#!/usr/bin/env python3
"""Сборка easy.math.3: HTML-страницы сайта (narod.ru) и SPA (build_spa/).

Использует программный API qsp_help_builder: ``api.Runner`` запускает
команды ``markdown-source-to-site`` и ``markdown-source-to-spa`` из
одного конфига ``qsp_help.toml``. Пути выхода берутся из того же конфига.
Запуск: python build_manuals.py
"""

from __future__ import annotations

import sys
from pathlib import Path

TOOLS_DIR = (Path(__file__).resolve().parent.parent.parent.parent.parent.parent.parent
    / "projects" / "github" / "qsp_wiki_to_help")
print(TOOLS_DIR)
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))

from qsp_help_builder import Runner

REBUILD_DIR = Path(__file__).resolve().parent
TOML_PATH = REBUILD_DIR / "qsp_help.toml"


def main() -> None:
    builder = Runner(config=TOML_PATH)

    print("== Сборка HTML-страниц сайта ==")
    builder.run("markdown-source-to-site")

    print("== Сборка SPA ==")
    builder.run("markdown-source-to-spa")


if __name__ == "__main__":
    main()
