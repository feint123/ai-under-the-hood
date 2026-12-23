#!/usr/bin/env python3
"""
极简确定性后向校验门禁示例（Sensors / Verification Hook）

演示视频核心原则：
「能用确定性脚本、Linter 和测试强制卡死的，绝不靠写小作文求模型遵守。」

默认内置两项开箱即用的检查：
1. AGENTS.md 字符预算检查（默认硬上限 <= 2,000 字符，防止规范膨胀导致上下文腐化）
2. 可选的代码规范 / 测试命令钩子（按项目技术栈取消注释或追加命令即可）

用法：
    python3 scripts/gate.py
    python3 scripts/gate.py --agents-file ./AGENTS.md --max-chars 2000
"""

from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path

# 按你的项目技术栈把确定性检查命令加到这里，例如：
# EXTRA_CHECKS = [
#     ("Lint", ["ruff", "check", "."]),
#     ("Typecheck", ["mypy", "src"]),
#     ("Unit Tests", ["pytest", "-q"]),
# ]
EXTRA_CHECKS: list[tuple[str, list[str]]] = []


def check_agents_budget(agents_path: Path, max_chars: int) -> tuple[bool, str]:
    if not agents_path.exists():
        return False, f"未找到 {agents_path}，请确认在项目根目录运行或通过 --agents-file 指定路径。"
    content = agents_path.read_text(encoding="utf-8")
    char_count = len(content)
    if char_count > max_chars:
        return (
            False,
            f"{agents_path.name} 当前 {char_count} 字符，超出硬上限 {max_chars} 字符（多出 {char_count - max_chars} 字符）。"
            "请把细节外链到 docs/ 或下沉为确定性检查脚本！",
        )
    return True, f"{agents_path.name} 预算合规：{char_count} / {max_chars} 字符。"


def run_command_check(name: str, cmd: list[str]) -> tuple[bool, str]:
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        detail = (proc.stdout + "\n" + proc.stderr).strip()
        return False, f"[{name}] 失败（exit={proc.returncode}）：\n{detail}"
    return True, f"[{name}] 通过（{' '.join(cmd)}）。"


def main() -> int:
    parser = argparse.ArgumentParser(description="Harness 确定性后向校验门禁脚本")
    parser.add_argument(
        "--agents-file",
        type=Path,
        default=Path(__file__).resolve().parent.parent / "AGENTS.md",
        help="待检查的 AGENTS.md 路径（默认指向脚本上级目录的 AGENTS.md）",
    )
    parser.add_argument(
        "--max-chars",
        type=int,
        default=2000,
        help="AGENTS.md 字符硬上限（默认 2000）",
    )
    args = parser.parse_args()

    checks: list[tuple[str, bool, str]] = []

    ok, msg = check_agents_budget(args.agents_file, args.max_chars)
    checks.append(("AGENTS.md 字符预算", ok, msg))

    for name, cmd in EXTRA_CHECKS:
        c_ok, c_msg = run_command_check(name, cmd)
        checks.append((name, c_ok, c_msg))

    failed = 0
    print("=== Harness Verification Gate ===")
    for name, passed, message in checks:
        status = "PASS" if passed else "FAIL"
        print(f"[{status}] {name}: {message}")
        if not passed:
            failed += 1

    if failed:
        print(f"\n门禁拦截：共 {failed} 项未通过，请根据上方真实报错修复后重跑。")
        return 1

    print("\n全部门禁通过，允许交卷！")
    return 0


if __name__ == "__main__":
    sys.exit(main())
