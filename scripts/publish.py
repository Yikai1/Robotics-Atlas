"""First publication to an unused public repository in the signed-in user's own account."""

import sys
import subprocess
import os
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
os.chdir(ROOT)
NAME = "Robotics-Atlas"


def run(*args):
    subprocess.run(args, check=True)


def value(*args):
    return subprocess.check_output(args, text=True).strip()


def main():
    if sys.argv[1:] != ["--public"]:
        raise SystemExit("First publication: python3 scripts/publish.py --public")
    for binary in ("git", "gh", "node"):
        if not shutil.which(binary):
            raise SystemExit("Missing command: " + binary)
    if subprocess.run(
        ["gh", "auth", "status", "--hostname", "github.com"],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    ).returncode:
        run(
            "gh",
            "auth",
            "login",
            "--hostname",
            "github.com",
            "--git-protocol",
            "https",
            "--web",
        )
    who = json.loads(value("gh", "api", "user", "--jq", "{login: .login, id: .id}"))
    owner = who["login"]
    repo = owner + "/" + NAME
    base = "https://github.com/" + repo
    site = "https://" + owner.lower() + ".github.io/" + NAME + "/"
    print("Destination:", base, flush=True)
    os.environ["GITHUB_REPOSITORY"] = repo
    run(sys.executable, "scripts/build.py")
    run("node", "--check", "docs/app.js")
    run(sys.executable, "-m", "unittest", "discover", "-s", "tests")
    if not (ROOT / ".git").exists():
        run("git", "init", "-b", "main")
    if value("git", "remote"):
        raise SystemExit("Existing remotes found. Use the existing repository instead.")
    if value("git", "branch", "--show-current") != "main":
        raise SystemExit("Expected branch main")
    if subprocess.run(
        ["git", "rev-parse", "--verify", "HEAD"], capture_output=True
    ).returncode:
        run(
            "git",
            "add",
            "examples",
            ".gitignore",
            "docs",
            "guides",
            "papers",
            "scripts",
            "tests",
            "SOURCES.md",
            "AGENTS.md",
            "README.md",
            "README.zh-CN.md",
        )
        run("git", "diff", "--cached", "--check")
        run(
            "git",
            "-c",
            "user.name=" + owner,
            "-c",
            f"user.email={who['id']}+{owner}@users.noreply.github.com",
            "commit",
            "--quiet",
            "-m",
            "Build the bilingual robotics research atlas",
        )
    if value("git", "status", "--porcelain"):
        raise SystemExit("Check uncommitted changes before publishing")
    # GitHub will reject a name collision. Never publish into an existing repository.
    run(
        "gh",
        "api",
        "--method",
        "POST",
        "user/repos",
        "-f",
        "name=" + NAME,
        "-F",
        "private=false",
        "-f",
        "description=A bilingual map of robotics research, with a focus on robot-use agents, simulation and control.",
        "-f",
        "homepage=" + site,
        "--jq",
        ".html_url",
    )
    run("git", "remote", "add", "origin", base + ".git")
    run(
        "git",
        "-c",
        "credential.helper=",
        "-c",
        "credential.helper=!gh auth git-credential",
        "push",
        "--set-upstream",
        "origin",
        "main",
    )
    run(
        "gh",
        "api",
        "--method",
        "POST",
        "repos/" + repo + "/pages",
        "-f",
        "source[branch]=main",
        "-f",
        "source[path]=/docs",
        "--jq",
        ".html_url",
    )
    print("Check the deployment:", base + "/actions")


if __name__ == "__main__":
    main()
