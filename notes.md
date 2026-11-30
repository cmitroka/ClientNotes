# Functions defined in your session (incl. profile)
Get-Command -CommandType Function
# Just yours by name pattern
Get-Command Push-Pr, Clear-MergedBranches, New-WorkBranch
# Aliases
Get-Alias ppr, gbclean, nb
# See the function body
Get-Content Function:\Push-Pr
# Open/edit the profile
notepad $PROFILE

cd C:\Users\chris\ClientNotes\api
dotnet run --launch-profile http

