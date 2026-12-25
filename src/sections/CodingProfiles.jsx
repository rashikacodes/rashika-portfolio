import React, { useEffect, useState } from "react";
import { FaGithub, FaStar, FaCodeBranch } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { FiArrowUpRight, FiCode } from "react-icons/fi";
import { personalInfo } from "../data/personal";
import SectionHeading from "../components/SectionHeading";
import CountUp from "../animations/CountUp";
import FadeContent from "../animations/FadeContent";

export const CodingProfiles = () => {
  const { leetcodeStats, githubStats, striverUrl } = personalInfo;

  const [lcSolved, setLcSolved] = useState(leetcodeStats.problemsSolved);
  const [lcLive, setLcLive] = useState(false);

  const [ghUser, setGhUser] = useState(null);
  const [ghTopLangs, setGhTopLangs] = useState([]);
  const [ghFeatured, setGhFeatured] = useState([]);
  const [ghLoading, setGhLoading] = useState(true);
  const [ghError, setGhError] = useState(false);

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
          setGhFeatured(
            repos.filter((r) => featuredNames.has(r.name.toLowerCase()))
          );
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
    <section
      id="coding"
      className="paper-grain relative z-10 bg-journal-bg py-20 pl-5 pr-9 sm:py-24 sm:pl-[6vw] sm:pr-[8vw]"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Coding Profiles"
          title="A little progress every day."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* GitHub Postcard */}
          <FadeContent>
            <div className="journal-postcard flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <FaGithub className="h-6 w-6 text-journal-espresso" />
                    <h3 className="font-serif text-2xl font-bold text-journal-espresso">
                      GitHub
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-journal-mocha">
                    @{githubStats.username}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {ghLoading && (
                    <p className="text-sm text-journal-mocha">
                      Loading GitHub profile details...
                    </p>
                  )}

                  {ghError && !ghLoading && (
                    <p className="text-sm text-journal-mocha">
                      @{githubStats.username} — visit GitHub to explore repositories.
                    </p>
                  )}

                  {!ghLoading && !ghError && ghUser && (
                    <p className="text-base text-journal-espresso">
                      <strong>{ghUser.public_repos}</strong> public repositories
                      {typeof ghUser.followers === "number"
                        ? ` · ${ghUser.followers} followers`
                        : ""}
                    </p>
                  )}

                  {ghTopLangs.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {ghTopLangs.map((lang) => (
                        <span
                          key={lang}
                          className="border border-journal-mocha/60 px-2.5 py-0.5 font-mono text-xs text-journal-espresso"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  )}

                  {ghFeatured.length > 0 && (
                    <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                      {ghFeatured.map((repo) => (
                        <a
                          key={repo.id}
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border border-journal-caramel bg-journal-cream/60 p-3 transition-colors hover:bg-journal-sand"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-sm text-journal-espresso">
                              {repo.name}
                            </span>
                            <span className="inline-flex items-center gap-2 font-mono text-xs text-journal-mocha">
                              <span className="inline-flex items-center gap-1">
                                <FaStar className="h-3 w-3" />
                                {repo.stargazers_count}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <FaCodeBranch className="h-3 w-3" />
                                {repo.forks_count}
                              </span>
                            </span>
                          </div>
                          {repo.language && (
                            <p className="mt-1 font-mono text-xs text-journal-mocha">
                              {repo.language}
                            </p>
                          )}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={githubStats.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-journal-espresso bg-journal-espresso px-5 py-2.5 text-sm font-semibold text-journal-cream transition-colors hover:bg-journal-mocha hover:border-journal-mocha"
                >
                  <span>Visit my GitHub</span>
                  <FiArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </FadeContent>

          {/* LeetCode Postcard */}
          <FadeContent delay={0.08}>
            <div className="journal-postcard flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <SiLeetcode className="h-6 w-6 text-journal-mocha" />
                    <h3 className="font-serif text-2xl font-bold text-journal-espresso">
                      LeetCode
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-journal-mocha">
                    @{leetcodeStats.username}
                  </span>
                </div>

                <div className="mt-5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-serif text-4xl font-bold text-journal-espresso sm:text-5xl">
                      <CountUp
                        to={lcSolved}
                        suffix={lcLive ? "" : leetcodeStats.suffix}
                      />
                    </span>
                    <span className="text-base font-medium text-journal-mocha">
                      problems solved
                    </span>
                  </div>

                  <p className="mt-3 text-base text-journal-espresso">
                    Consistently strengthening Data Structures &amp; Algorithms in{" "}
                    <strong>{leetcodeStats.primaryLanguage}</strong> across arrays,
                    trees, graphs, and dynamic programming.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={leetcodeStats.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-journal-espresso bg-journal-espresso px-5 py-2.5 text-sm font-semibold text-journal-cream transition-colors hover:bg-journal-mocha hover:border-journal-mocha"
                >
                  <span>Visit my LeetCode</span>
                  <FiArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </FadeContent>

          {/* Conditional Striver / takeUforward Postcard */}
          {Boolean(striverUrl) && (
            <FadeContent delay={0.12} className="lg:col-span-2">
              <div className="journal-postcard flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <FiCode className="h-6 w-6 text-journal-mocha" />
                  <div>
                    <h3 className="font-serif text-xl font-bold text-journal-espresso">
                      Striver / takeUforward
                    </h3>
                    <p className="text-sm text-journal-mocha">
                      Structured DSA Practice Profile
                    </p>
                  </div>
                </div>
                <a
                  href={striverUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 border border-journal-espresso bg-journal-espresso px-5 py-2.5 text-sm font-semibold text-journal-cream"
                >
                  <span>Open Profile</span>
                  <FiArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </FadeContent>
          )}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
