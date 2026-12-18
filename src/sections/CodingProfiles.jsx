import React, { useEffect, useState } from "react";
import { FaGithub, FaStar, FaCodeBranch } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FiExternalLink, FiCode, FiAlertCircle } from "react-icons/fi";
import { personalInfo } from "../data/personal";
import SectionHeading from "../components/SectionHeading";
import SpotlightCard from "../animations/SpotlightCard";
import CountUp from "../animations/CountUp";
import FadeContent from "../animations/FadeContent";

export const CodingProfiles = () => {
  const { leetcodeStats, githubStats, striverUrl } = personalInfo;

  const [lcSolved, setLcSolved] = useState(leetcodeStats.problemsSolved);
  const [lcBreakdown, setLcBreakdown] = useState(null);
  const [lcLive, setLcLive] = useState(false);

  const [ghUser, setGhUser] = useState(null);
  const [ghTopLangs, setGhTopLangs] = useState([]);
  const [ghFeatured, setGhFeatured] = useState([]);
  const [ghLoading, setGhLoading] = useState(true);
  const [ghError, setGhError] = useState(false);
  const [chartFailed, setChartFailed] = useState(false);

  useEffect(() => {
    let active = true;

    fetch(`https://leetcode-stats-api.herokuapp.com/${leetcodeStats.username}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || data.status !== "success") return;
        if (
          typeof data.totalSolved === "number" &&
          data.totalSolved >= leetcodeStats.problemsSolved
        ) {
          setLcSolved(data.totalSolved);
          setLcBreakdown({
            easy: data.easySolved,
            medium: data.mediumSolved,
            hard: data.hardSolved,
          });
          setLcLive(true);
        }
      })
      .catch(() => {});

    Promise.all([
      fetch(`https://api.github.com/users/${githubStats.username}`).then((r) => {
        if (!r.ok) throw new Error("GitHub user fetch failed");
        return r.json();
      }),
      fetch(
        `https://api.github.com/users/${githubStats.username}/repos?per_page=100&sort=updated`
      ).then((r) => {
        if (!r.ok) throw new Error("GitHub repos fetch failed");
        return r.json();
      }),
    ])
      .then(([user, repos]) => {
        if (!active) return;
        setGhUser(user);

        if (Array.isArray(repos)) {
          const langCounts = {};
          for (const repo of repos) {
            if (repo.language) {
              langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
            }
          }
          const sortedLangs = Object.entries(langCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 4)
            .map(([lang]) => lang);
          setGhTopLangs(sortedLangs);

          const featuredNames = new Set(
            githubStats.featuredRepos.map((n) => n.toLowerCase())
          );
          const matched = repos.filter((r) =>
            featuredNames.has(r.name.toLowerCase())
          );
          setGhFeatured(matched);
        }
        setGhLoading(false);
      })
      .catch(() => {
        if (active) {
          setGhError(true);
          setGhLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [
    leetcodeStats.username,
    leetcodeStats.problemsSolved,
    githubStats.username,
    githubStats.featuredRepos,
  ]);

  return (
    <section id="stats" className="relative z-10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Online Profiles"
          title="Coding Profiles"
          description="Problem-solving progress on LeetCode and open-source activity on GitHub."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* LeetCode Card */}
          <FadeContent>
            <SpotlightCard className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-ide-border pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-ide-border bg-ide-bg text-ide-amber">
                      <SiLeetcode className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-ide-text">
                        LeetCode
                      </h3>
                      <p className="text-sm text-ide-subtle">
                        @{leetcodeStats.username}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-ide-border bg-ide-bg px-3 py-1 text-xs font-medium text-ide-green">
                    {lcLive ? "Live Synced" : leetcodeStats.primaryLanguage}
                  </span>
                </div>

                <div className="mt-5 rounded-xl border border-ide-border bg-ide-bg/75 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ide-subtle">
                    Problems Solved
                  </p>
                  <div className="mt-1.5 flex items-baseline gap-2.5">
                    <span className="text-4xl font-extrabold text-ide-cyan">
                      <CountUp
                        to={lcSolved}
                        suffix={lcLive ? "" : leetcodeStats.suffix}
                      />
                    </span>
                    <span className="text-sm font-medium text-ide-muted">
                      problems solved
                    </span>
                  </div>

                  {lcBreakdown ? (
                    <div className="mt-4 grid grid-cols-3 gap-2.5 text-xs">
                      <div className="rounded-lg border border-ide-border bg-ide-surface px-3 py-2">
                        <span className="font-medium text-ide-green">Easy</span>
                        <p className="mt-0.5 text-base font-bold text-ide-text">
                          {lcBreakdown.easy}
                        </p>
                      </div>
                      <div className="rounded-lg border border-ide-border bg-ide-surface px-3 py-2">
                        <span className="font-medium text-ide-amber">Medium</span>
                        <p className="mt-0.5 text-base font-bold text-ide-text">
                          {lcBreakdown.medium}
                        </p>
                      </div>
                      <div className="rounded-lg border border-ide-border bg-ide-surface px-3 py-2">
                        <span className="font-medium text-ide-violet">Hard</span>
                        <p className="mt-0.5 text-base font-bold text-ide-text">
                          {lcBreakdown.hard}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-3 text-sm text-ide-muted">
                      Primary DSA language:{" "}
                      <span className="font-semibold text-ide-amber">
                        {leetcodeStats.primaryLanguage}
                      </span>{" "}
                      — Arrays, Trees, Graphs &amp; Dynamic Programming.
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={leetcodeStats.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-ide-border bg-ide-bg px-4 py-2.5 text-sm font-semibold text-ide-text transition-colors hover:border-ide-amber/60 hover:text-ide-amber focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
                >
                  <span>View LeetCode Profile</span>
                  <FiExternalLink className="h-4 w-4" />
                </a>
              </div>
            </SpotlightCard>
          </FadeContent>

          {/* GitHub Card */}
          <FadeContent delay={0.08}>
            <SpotlightCard className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-ide-border pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-ide-border bg-ide-bg text-ide-violet">
                      <FaGithub className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-ide-text">
                        GitHub
                      </h3>
                      <p className="text-sm text-ide-subtle">
                        @{githubStats.username}
                      </p>
                    </div>
                  </div>
                  {ghUser && typeof ghUser.public_repos === "number" && (
                    <span className="rounded-full border border-ide-border bg-ide-bg px-3 py-1 text-xs font-semibold text-ide-cyan">
                      <CountUp to={ghUser.public_repos} /> public repos
                    </span>
                  )}
                </div>

                <div className="mt-5 space-y-4">
                  {ghLoading && (
                    <div className="rounded-xl border border-ide-border bg-ide-bg/75 p-4 text-sm text-ide-muted">
                      Loading GitHub repositories...
                    </div>
                  )}

                  {ghError && !ghLoading && (
                    <div className="flex items-center gap-2.5 rounded-xl border border-ide-border bg-ide-bg/75 p-4 text-sm text-ide-amber">
                      <FiAlertCircle className="h-4 w-4 shrink-0" />
                      <span>
                        GitHub stats are temporarily unavailable. Visit the profile directly below.
                      </span>
                    </div>
                  )}

                  {!ghLoading && !ghError && (
                    <>
                      {ghTopLangs.length > 0 && (
                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ide-subtle">
                            Top Languages
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {ghTopLangs.map((lang) => (
                              <span
                                key={lang}
                                className="rounded-lg border border-ide-border bg-ide-bg px-2.5 py-1 font-mono text-xs text-ide-green"
                              >
                                {lang}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {ghFeatured.length > 0 && (
                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-ide-subtle">
                            Featured Repositories
                          </p>
                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {ghFeatured.map((repo) => (
                              <a
                                key={repo.id}
                                href={repo.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-xl border border-ide-border bg-ide-bg/75 p-3.5 transition-colors hover:border-ide-violet/50"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-sm font-semibold text-ide-cyan">
                                    {repo.name}
                                  </span>
                                  <span className="inline-flex items-center gap-2.5 text-xs text-ide-muted">
                                    <span className="inline-flex items-center gap-1">
                                      <FaStar className="h-3 w-3 text-ide-amber" />
                                      {repo.stargazers_count}
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                      <FaCodeBranch className="h-3 w-3 text-ide-violet" />
                                      {repo.forks_count}
                                    </span>
                                  </span>
                                </div>
                                {repo.language && (
                                  <p className="mt-1 font-mono text-xs text-ide-subtle">
                                    {repo.language}
                                  </p>
                                )}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {!chartFailed && (
                    <div className="overflow-hidden rounded-xl border border-ide-border bg-ide-bg/80 p-3.5">
                      <p className="mb-2 text-xs font-medium text-ide-subtle">
                        Contribution Activity
                      </p>
                      <img
                        src={`https://ghchart.rshah.org/8b5cf6/${githubStats.username}`}
                        alt={`GitHub contribution graph for ${githubStats.username}`}
                        loading="lazy"
                        onError={() => setChartFailed(true)}
                        className="w-full rounded opacity-90"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={githubStats.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-ide-border bg-ide-bg px-4 py-2.5 text-sm font-semibold text-ide-text transition-colors hover:border-ide-violet/60 hover:text-ide-cyan focus:outline-none focus-visible:ring-2 focus-visible:ring-ide-cyan"
                >
                  <span>View GitHub Profile</span>
                  <FiExternalLink className="h-4 w-4" />
                </a>
              </div>
            </SpotlightCard>
          </FadeContent>

          {/* Conditional Striver / takeUforward Card */}
          {Boolean(striverUrl) && (
            <FadeContent delay={0.12} className="lg:col-span-2">
              <SpotlightCard className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-ide-border bg-ide-bg text-ide-green">
                    <FiCode className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-ide-text">
                      Striver / takeUforward
                    </h3>
                    <p className="text-sm text-ide-muted">
                      Structured DSA Practice Profile
                    </p>
                  </div>
                </div>
                <a
                  href={striverUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-ide-border bg-ide-bg px-5 py-2.5 text-sm font-semibold text-ide-green hover:border-ide-green/50"
                >
                  <span>Open Profile</span>
                  <FiExternalLink className="h-4 w-4" />
                </a>
              </SpotlightCard>
            </FadeContent>
          )}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
