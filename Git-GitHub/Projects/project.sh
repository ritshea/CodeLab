# Resolve a conflict during a rebase
git checkout feature-branch
git rebase main
# ... edit file to resolve conflict ...
git add resolved_file.txt
git rebase --continue