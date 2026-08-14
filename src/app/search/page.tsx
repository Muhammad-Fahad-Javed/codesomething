// src/app/search/page.tsx
'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { problems } from '@/data/problems';
import { articles } from '@/data/articles';
import { projects } from '@/data/projects';
import { topics } from '@/data/lessons';
import { Search as SearchIcon, BookOpen, Code, Briefcase, Newspaper } from 'lucide-react';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  const searchResults = {
    lessons: topics.flatMap((topic) =>
      topic.lessons.filter(
        (lesson) =>
          lesson.title.toLowerCase().includes(query.toLowerCase()) ||
          lesson.description.toLowerCase().includes(query.toLowerCase())
      )
    ),
    problems: problems.filter(
      (problem) =>
        problem.title.toLowerCase().includes(query.toLowerCase()) ||
        problem.description.toLowerCase().includes(query.toLowerCase()) ||
        problem.topic.toLowerCase().includes(query.toLowerCase())
    ),
    projects: projects.filter(
      (project) =>
        project.title.toLowerCase().includes(query.toLowerCase()) ||
        project.description.toLowerCase().includes(query.toLowerCase())
    ),
    articles: articles.filter(
      (article) =>
        article.title.toLowerCase().includes(query.toLowerCase()) ||
        article.description.toLowerCase().includes(query.toLowerCase())
    ),
  };

  const totalResults = Object.values(searchResults).reduce((acc, arr) => acc + arr.length, 0);

  return (
    <>
      <section className="py-8 md:py-12 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Search' }]} />
          <div className="mt-6">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {query ? `Results for "${query}"` : 'Search CodeSomething'}
            </h1>
            <p className="text-secondary">
              {totalResults} {totalResults === 1 ? 'result' : 'results'} found
            </p>
          </div>
        </Container>
      </section>

      <section className="py-8 md:py-12">
        <Container>
          {!query ? (
            <Card className="text-center py-12">
              <SearchIcon className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Search for Something</h3>
              <p className="text-secondary">
                Enter a search term to find lessons, problems, projects, and articles.
              </p>
            </Card>
          ) : totalResults === 0 ? (
            <Card className="text-center py-12">
              <p className="text-secondary">No results found for "{query}".</p>
              <p className="text-sm text-secondary mt-2">Try a different search term.</p>
            </Card>
          ) : (
            <div className="space-y-8">
              {searchResults.lessons.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-accent" />
                    Lessons ({searchResults.lessons.length})
                  </h2>
                  <div className="space-y-3">
                    {searchResults.lessons.map((lesson) => (
                      <Card key={lesson.id} hover>
                        <Link href={`/learn/cpp/${lesson.topic}/${lesson.slug}`} className="hover:no-underline">
                          <h3 className="font-semibold text-primary">{lesson.title}</h3>
                          <p className="text-secondary text-sm">{lesson.description}</p>
                          <Badge variant="outline" size="sm" className="mt-2">
                            {lesson.topic}
                          </Badge>
                        </Link>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.problems.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Code className="w-5 h-5 text-accent" />
                    Problems ({searchResults.problems.length})
                  </h2>
                  <div className="space-y-3">
                    {searchResults.problems.map((problem) => (
                      <Card key={problem.id} hover>
                        <Link href={`/practice/problems/${problem.slug}`} className="hover:no-underline">
                          <h3 className="font-semibold text-primary">{problem.title}</h3>
                          <p className="text-secondary text-sm">{problem.description}</p>
                          <div className="flex gap-2 mt-2">
                            <Badge
                              variant={
                                problem.difficulty === 'Easy'
                                  ? 'success'
                                  : problem.difficulty === 'Medium'
                                  ? 'warning'
                                  : 'error'
                              }
                              size="sm"
                            >
                              {problem.difficulty}
                            </Badge>
                            <Badge variant="outline" size="sm">
                              {problem.topic}
                            </Badge>
                          </div>
                        </Link>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.projects.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-accent" />
                    Projects ({searchResults.projects.length})
                  </h2>
                  <div className="space-y-3">
                    {searchResults.projects.map((project) => (
                      <Card key={project.id} hover>
                        <Link href={`/projects/${project.slug}`} className="hover:no-underline">
                          <h3 className="font-semibold text-primary">{project.title}</h3>
                          <p className="text-secondary text-sm">{project.description}</p>
                          <div className="flex gap-2 mt-2">
                            <Badge
                              variant={
                                project.difficulty === 'Beginner'
                                  ? 'success'
                                  : project.difficulty === 'Intermediate'
                                  ? 'warning'
                                  : 'error'
                              }
                              size="sm"
                            >
                              {project.difficulty}
                            </Badge>
                            <Badge variant="outline" size="sm">
                              {project.concepts[0]}
                            </Badge>
                          </div>
                        </Link>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.articles.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Newspaper className="w-5 h-5 text-accent" />
                    Articles ({searchResults.articles.length})
                  </h2>
                  <div className="space-y-3">
                    {searchResults.articles.map((article) => (
                      <Card key={article.id} hover>
                        <Link href={`/blog/${article.slug}`} className="hover:no-underline">
                          <h3 className="font-semibold text-primary">{article.title}</h3>
                          <p className="text-secondary text-sm">{article.description}</p>
                          <div className="flex gap-2 mt-2">
                            <Badge variant="accent" size="sm">
                              {article.category}
                            </Badge>
                            <Badge variant="outline" size="sm">
                              {article.readTime}
                            </Badge>
                          </div>
                        </Link>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
