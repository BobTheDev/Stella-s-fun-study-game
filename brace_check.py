from pathlib import Path
import sys
code = Path('stella-math-test-21.html').read_text(encoding='utf-8')
import re
code = re.search(r'<script>([\s\S]*)</script>', code).group(1)
stack = []
state = None
for i, ch in enumerate(code):
    if state is None:
        if ch == '"': state = 'd'
        elif ch == "'": state = 's'
        elif ch == '`': state = 't'
        elif ch == '/' and i+1 < len(code) and code[i+1] == '/': state = 'l'; continue
        elif ch == '/' and i+1 < len(code) and code[i+1] == '*': state = 'c'; continue
        elif ch == '{': stack.append(i)
        elif ch == '}':
            if stack: stack.pop()
            else:
                print('extra } at', i); sys.exit()
    elif state == 'd':
        if ch == '"' and code[i-1] != '\\': state = None
    elif state == 's':
        if ch == "'" and code[i-1] != '\\': state = None
    elif state == 't':
        if ch == '`' and code[i-1] != '\\': state = None
    elif state == 'l':
        if ch == '\n': state = None
    elif state == 'c':
        if ch == '*' and i+1 < len(code) and code[i+1] == '/': state = None
    
if stack:
    idx = stack[-1]
    print('unclosed { at', idx)
    print(code[idx-60:idx+60])
else:
    print('all braces closed')
