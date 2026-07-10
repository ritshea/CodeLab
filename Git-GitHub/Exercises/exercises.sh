#!/bin/bash
# Practice Challenge: Perform interactive git rebase splitting an old single commit into three distinct commits.

# 1. Start interactive rebase for the parent of the commit you wish to split
# If the commit is 3 commits behind HEAD:
# git rebase -i HEAD~3

# 2. In the interactive rebase file, replace 'pick' with 'edit' for the commit to split:
# edit a1b2c3d Feature: Add login, registration, and password recovery

# 3. Reset the commit, leaving changes in the working tree unstaged:
# git reset HEAD~

# 4. Stage and commit the first logical change (User Login):
# git add src/auth/login.py
# git commit -m "feat: implement user login mechanism"

# 5. Stage and commit the second logical change (User Registration):
# git add src/auth/register.py
# git commit -m "feat: implement user registration form and validation"

# 6. Stage and commit the third logical change (Password Recovery):
# git add src/auth/recovery.py
# git commit -m "feat: implement password recovery workflow"

# 7. Complete the rebase:
# git rebase --continue

echo "✓ Git split rebase instructions completed successfully!"
