import pathlib, sys, json, unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import build, radar


class Catalog(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.data = json.loads(
            (ROOT / "docs/data.js")
            .read_text()
            .removeprefix("window.ATLAS=")
            .strip()
            .removesuffix(";")
        )
        cls.p = cls.data["papers"]
        cls.ids = {p["id"]: i for i, p in enumerate(cls.p)}

    def test_catalog_and_paths(self):
        self.assertEqual(len(self.p), len(self.ids))
        self.assertEqual(len(self.p), len(list((ROOT / "papers").glob("*/*.md"))))
        self.assertGreaterEqual(len(self.p), 1056)
        self.assertEqual(len(self.data["groups"]), 8)
        self.assertEqual(sum(map(len, self.data["tracks"].values())), 24)
        for p in self.p:
            self.assertTrue((ROOT / p["path"]).is_file())
            self.assertTrue(0 <= p["x"] <= 1 and 0 <= p["y"] <= 1)
            self.assertIn(p["area"], self.data["areas"])
            self.assertTrue(p["tags"])

    def test_graph(self):
        for i, p in enumerate(self.p):
            for kind in ["near", "cites"]:
                adj = p[kind]
                self.assertNotIn(i, adj)
                self.assertEqual(len(adj), len(set(adj)))
                self.assertTrue(
                    all(isinstance(j, int) and 0 <= j < len(self.p) for j in adj)
                )
            for k, u in p["evidence"].items():
                self.assertIn(self.ids[k], p["cites"])
                build.urlcheck(u)

    def test_collections_and_roles(self):
        # Roles overlap. The broader collection also has simulation and benchmark papers.
        rua = [r for r in self.p if r.get("rua")]
        self.assertGreaterEqual(len(rua), 917)
        self.assertEqual({r["rua"] for r in rua}, set(build.CLUSTERS))
        self.assertEqual(len(build.CLUSTERS), 9)
        self.assertGreaterEqual(sum("RUA" in r["tags"] for r in rua), 527)
        self.assertTrue(any({"RDA", "RUA"} <= set(r["tags"]) for r in rua))
        self.assertTrue(any({"RDA", "RUA"}.isdisjoint(r["tags"]) for r in rua))
        self.assertEqual(self.p[self.ids["2611.18562"]]["rua"], "control")
        self.assertNotIn("rua", self.p[self.ids["2107.04034"]])
        self.assertEqual(self.p[self.ids["2107.04034"]]["area"], "control")
        self.assertGreaterEqual(
            sum(len(r["evidence"]) for r in self.p if "运动与全身控制" in r["tags"]), 266
        )
        for area, names in self.data["tracks"].items():
            self.assertTrue(2 <= len(names) <= 4)
            self.assertEqual(
                set(names), {r["track"] for r in self.p if r["area"] == area}
            )

    def test_simulation(self):
        sim = [p for p in self.p if p.get("simulation")]
        primary = [p for p in sim if "simStudy" not in p]
        self.assertEqual(len(build.SIMULATION), 9)
        self.assertEqual({p["simulation"] for p in primary}, set(build.SIMULATION))
        self.assertTrue(any("rua" in p for p in primary))
        self.assertTrue(any("rua" not in p for p in primary))
        self.assertTrue(any(p["area"] != "simulation" for p in primary))
        # Project roles, primary area, and settings do not grant collection membership.
        def row(key):
            return self.p[self.ids[key]]
        for key in ["2611.18562", "2107.04034", "2612.10332", "2609.36171",
                    "2610.29161", "2606.06218", "2610.40799", "2607.04434"]:
            self.assertNotIn("simulation", row(key), key)
        self.assertIn("sim", row("2611.18562")["validation"])
        self.assertEqual(row("2606.06218")["area"], "simulation")
        for key, expected in {
            "2610.28585": "scene", "2612.03411": "assets", "2612.29589": "calibration",
            "mujoco": "physics", "2109.04027": "sensors", "2612.39173": "world",
            "2511.04831": "platform", "2610.41857": "verification", "2405.05941": "validation"
        }.items():
            self.assertEqual(row(key)["simulation"], expected)
            self.assertNotIn("simStudy", row(key))
        self.assertIn("#A3.T3", row("2610.11248")["simStudy"])
        self.assertEqual(row("2610.11248")["simulation"], "calibration")
        for item in sim:
            self.assertEqual(set(item["simContribution"]), {"en", "zh"})
            if "simStudy" in item:
                self.assertIn("#", item["simStudy"])
                build.urlcheck(item["simStudy"])
        pairs = [(p, row(c["id"])) for p in primary for c in p.get("comparisons", [])
                 if row(c["id"]) in primary]
        self.assertEqual({p["simulation"] for pair in pairs for p in pair}, set(build.SIMULATION))
        self.assertEqual(build.SIMULATION, self.data["simulationClusters"])
        self.assertEqual(build.FACETS, self.data["facets"])
        for p in self.p:
            if "secondary" in p:
                self.assertIn(p["secondary"], build.AREAS)
                self.assertNotEqual(p["secondary"], p["area"])
            if "validation" in p:
                self.assertTrue(set(p["validation"]) <= {"sim", "hardware"})
        for dim in build.FACETS.values():
            for _, _, tags in dim.values():
                self.assertTrue(any(set(tags).intersection(p["tags"]) for p in self.p))

    def test_simulation_evidence_required(self):
        from unittest.mock import patch
        path = ROOT / "papers" / "simulation" / "2610.28585.md"
        source = path.read_text()
        stripped = "".join(line for line in source.splitlines(True)
                           if not line.startswith("simContribution: "))
        with patch.object(pathlib.Path, "read_text", return_value=stripped):
            with self.assertRaisesRegex(ValueError, "simulation contribution"):
                build.load(path)
        with patch.object(pathlib.Path, "read_text", return_value=source.replace(
                'simulation: "scene"', 'simStudy: "https://arxiv.org/abs/2610.28585"')):
            with self.assertRaisesRegex(ValueError, "missing simulation cluster"):
                build.load(path)

    def test_doc_links(self):
        import re
        for md in [*ROOT.glob("*.md"), *(ROOT / "guides").glob("*.md")]:
            for target in re.findall(r"\]\(([^)]+)\)", md.read_text()):
                if target.startswith(("https://", "http://", "#")):
                    continue
                self.assertTrue((md.parent / target.split("#")[0]).exists(), (md, target))

    def test_reading_priority_and_ideas(self):
        self.assertEqual(set(r["grade"] for r in self.p), set("SABC"))
        top = [p for p in self.p if p["grade"] in ("S", "A")]
        self.assertLessEqual(len(top), build.SHORTLIST_LIMIT)
        self.assertEqual(set(self.data["areas"]), {p["area"] for p in top})
        for lang in ("zh", "en"):
            self.assertEqual(len(self.p), len({p["idea"][lang] for p in self.p}))
        for p in self.p:
            self.assertNotEqual(p["idea"]["en"], p["title"])
            self.assertRegex(p["idea"]["zh"], "[一-龥]")
            self.assertNotRegex(p["idea"]["en"], "[一-龥]")
            for tag in p["tags"]:
                self.assertNotRegex(self.data["translations"][tag], "[一-龥]")

    def test_comparisons_and_sources(self):
        pairs = set()
        for p in self.p:
            if "trace" in p:
                self.assertIn(p["trace"]["peer"], self.ids)
                build.urlcheck(p["trace"]["url"])
            for pair in p.get("comparisons", []):
                self.assertIn(pair["id"], self.ids)
                self.assertTrue(pair["en"] and pair["zh"])
                key = frozenset([p["id"], pair["id"]])
                self.assertEqual(len(key), 2)
                self.assertNotIn(key, pairs)
                pairs.add(key)
        self.assertGreaterEqual(len(pairs), 32)
        self.assertIn(frozenset(["2610.02459", "2611.18562"]), pairs)
        self.assertIn("2209.07753", self.p[self.ids["2610.02459"]]["evidence"])

    def test_source_parity(self):
        rows = build.build_rows()
        self.assertEqual(len(rows), len(self.p))
        for row, compiled in zip(rows, self.p):
            self.assertEqual(row, {key: compiled[key] for key in row})
        self.assertEqual(build.CLUSTERS, self.data["clusters"])
        self.assertEqual(build.TAGS, self.data["translations"])

    def test_no_private_data(self):
        for path in (ROOT / "docs").glob("*"):
            self.assertFalse(build.PRIVATE.search(path.read_text()), path)
        for url in [
            "file:///private",
            "javascript:alert(0)",
            "http://example.com",
            "https://user:pass@example.com",
        ]:
            with self.assertRaises(ValueError):
                build.urlcheck(url)

    def test_radar(self):
        items = [
            ("2611.18562v2", "Different spelling"),
            ("9999.99999", "Robot locomotion"),
            ("9999.99999v2", "Duplicate"),
            ("9999.99998", self.p[0]["title"].replace("&", "&amp;")),
        ]
        raw = (
            "<rss><channel>"
            + "".join(
                f"<item><title>{s}</title><link>https://arxiv.org/abs/{k}</link></item>"
                for k, s in items
            )
            + "</channel></rss>"
        )
        self.assertEqual(
            radar.screen(raw.encode(), self.p),
            [(["运动控制"], "9999.99999", "Robot locomotion")],
        )
        self.assertFalse(radar.screen(b"<rss><channel/></rss>", self.p))
