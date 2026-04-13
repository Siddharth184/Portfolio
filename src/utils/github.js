const GITHUB_USERNAME = 'siddharth184';
const GITHUB_API = 'https://api.github.com';

export async function fetchGitHubRepos(username = GITHUB_USERNAME) {
  try {
    const response = await fetch(
      `${GITHUB_API}/users/${username}/repos?sort=updated&per_page=6&type=owner`,
      {
        headers: { 'Accept': 'application/vnd.github.v3+json' }
      }
    );

    if (!response.ok) throw new Error('GitHub API error');

    const repos = await response.json();
    return repos.map(repo => ({
      name: repo.name,
      description: repo.description || 'No description',
      language: repo.language || 'Unknown',
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      url: repo.html_url,
      updatedAt: repo.updated_at
    }));
  } catch (error) {
    console.error('Failed to fetch GitHub repos:', error);
    return null;
  }
}

