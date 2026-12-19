"""Compare syntax without importing either revision or executing candidate code."""
import ast
import json
import re
import sys


def skeleton(source, exam):
    if any(re.search(r'coding[=:]', line) for line in source.splitlines()[:2]):
        raise ValueError('Only default UTF-8 input is supported')
    tree = ast.parse(source)
    area = tree
    if exam:
        functions = [n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == 'revisions']
        if len(functions) != 1:
            raise ValueError('Missing unique revision table')
        area = functions[0]
    for node in ast.walk(area):
        if not isinstance(node, ast.Call) or not isinstance(node.func, ast.Name):
            continue
        if node.func.id not in ({'s'} if exam else {'b', 'p', 'block', 'pair'}):
            continue
        for i, arg in enumerate(node.args):
            marks = exam and i == 0
            if isinstance(arg, ast.Constant) and type(arg.value) is (int if marks else str):
                arg.value = 0 if marks else ''
    return ast.dump(tree)


before, after, exam = json.load(sys.stdin)
print(json.dumps(skeleton(before, exam) == skeleton(after, exam)))
