#!/usr/bin/env tsx
/**
 * Fetch all public repos for user 'xein-al' from GitHub GraphQL API
 * Saves to src/data/projects.json with TypeScript types
 */

import { graphql } from '@octokit/graphql';
import { writeFileSync } from 'fs';
import { resolve } from 'path';
import { z } from 'zod';

// Define TypeScript interface for project data
const ProjectSchema = z.object({
  name: z.string(),
  description: z.string(),
  url: z.string(),
  homepage: z.string().optional(),
  isPrivate: z.boolean(),
  isArchived: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  pushedAt: z.string(),
  stargazerCount: z.number(),
  forkCount: z.number(),
  watcherCount: z.number(),
  license: z.string().optional(),
  primaryLanguage: z.string().optional(),
  topics: z.array(z.string()),
  primaryLanguageHex: z.string().optional(),
});

const projectsSchema = z.array(ProjectSchema);

interface RepoNode {
  name: string;
  description: string | null;
  url: string;
  homepageUrl: string | null;
  isPrivate: boolean;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  stargazerCount: number;
  forkCount: number;
  watchers: { totalCount: number };
  licenseInfo: { name: string } | null;
  primaryLanguage: { name: string; color: string } | null;
  repositoryTopics: { nodes: { topic: { name: string } }[] };
}

interface RepoQueryResult {
  user: {
    repositories: {
      nodes: RepoNode[];
      pageInfo: { hasNextPage: boolean; endCursor: string | null };
    };
  } | null;
}

async function main() {
  console.log('Fetching public repositories for user xein-al...');

  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.log('⚠️  No GITHUB_TOKEN — using existing src/data/projects.json');
    return;
  }

  const octokit = graphql.defaults({
    headers: {
      authorization: `Bearer ${token}`,
    },
  });

  const query = `
    query($username: String!, $cursor: String) {
      user(login: $username) {
        repositories(first: 100, after: $cursor, orderBy: {field: CREATED_AT, direction: DESC}, privacy: PUBLIC) {
          nodes {
            name
            description
            url
            homepageUrl
            isPrivate
            isArchived
            createdAt
            updatedAt
            pushedAt
            stargazerCount
            forkCount
            watchers {
              totalCount
            }
            licenseInfo {
              name
            }
            primaryLanguage {
              name
              color
            }
            repositoryTopics(first: 20) {
              nodes {
                topic {
                  name
                }
              }
            }
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    }
  `;

  let allRepositories: any[] = [];
  let hasNextPage = true;
  let cursor: string | null = null;

  while (hasNextPage) {
    const variables: { username: string; cursor: string | null } = { username: 'xein-al', cursor };
    const result: RepoQueryResult = await octokit<RepoQueryResult>(query, variables);
    const user = result.user;

    if (!user || !user.repositories) {
      console.error('❌ Error: No repositories found for user xein-al');
      process.exit(1);
    }

    allRepositories = [...allRepositories, ...user.repositories.nodes];
    hasNextPage = user.repositories.pageInfo.hasNextPage;
    cursor = user.repositories.pageInfo.endCursor;
  }

  console.log(`Found ${allRepositories.length} public repositories`);

  // Transform data to match our schema
  const projects = allRepositories.map(repo => {
    const topics = repo.repositoryTopics.nodes.map((n: any) => n.topic.name);
    const license = repo.licenseInfo ? repo.licenseInfo.name : undefined;
    const primaryLanguageHex = repo.primaryLanguage?.color;

    return {
      name: repo.name,
      description: repo.description || '',
      url: repo.url,
      homepage: repo.homepageUrl || '',
      isPrivate: repo.isPrivate,
      isArchived: repo.isArchived,
      createdAt: repo.createdAt,
      updatedAt: repo.updatedAt,
      pushedAt: repo.pushedAt,
      stargazerCount: repo.stargazerCount,
      forkCount: repo.forkCount,
      watcherCount: repo.watchers.totalCount,
      license,
      primaryLanguage: repo.primaryLanguage?.name,
      primaryLanguageHex: primaryLanguageHex,
      topics,
    };
  });

  // Validate and sort
  const parsedProjects = projectsSchema.parse(projects);
  parsedProjects.sort((a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime());

  // Write to file
  const outputPath = resolve('src/data/projects.json');
  writeFileSync(outputPath, JSON.stringify(parsedProjects, null, 2), 'utf-8');
  console.log(`✅ Saved ${parsedProjects.length} projects to ${outputPath}`);
}

main().catch(error => {
  console.error('❌ Error:', error);
  process.exit(1);
});