// Client-side fetch API call example
fetch('https://api.github.com/repos/ritshea/CodeLab')
  .then(res => res.json())
  .then(data => console.log(`Repo Stars: ${data.stargazers_count}`));