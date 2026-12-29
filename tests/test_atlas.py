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
        self.assertEqual(len(self.data["groups"]), 10)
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

    def test_focus(self):
        for topic, minimum, arcs in [("RUA", 475, 1588), ("Locomotion RL", 46, 266)]:
            selected = {i for i, p in enumerate(self.p) if topic in p["tags"]}
            self.assertGreaterEqual(len(selected), minimum)
            links = [
                (i, j) for i in selected for j in self.p[i]["cites"] if j in selected
            ]
            self.assertGreaterEqual(len(links), arcs)
            if topic == "Locomotion RL":
                self.assertGreaterEqual(
                    len(set(self.p[i]["tags"][0] for i in selected)), 11
                )
                self.assertGreaterEqual(
                    sum(self.p[j]["id"] in self.p[i]["evidence"] for i, j in links), 266
                )
        self.assertIn("RUA", self.p[self.ids["2611.18562"]]["tags"])
        self.assertIn("Locomotion RL", self.p[self.ids["2107.04034"]]["tags"])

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
