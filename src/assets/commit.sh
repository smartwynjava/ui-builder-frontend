#!/bin/bash

read -r -p 'Commit message: ' desc  # prompt user for commit message
echo "branch :"
git branch                          # check current branch
read -r -p 'Commit branch: ' branch # prompt user for commit message
git add .                           # track all files
git add -u                          # track deletes
git commit -m "$desc"               # commit with message
git push origin "$branch"           # push to origin
