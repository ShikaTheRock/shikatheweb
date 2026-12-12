import { Link } from "@tanstack/react-router";
import { home, latestPosts, orbit, project, site, socialLinks, type Language, type Post } from "@/lib/content";
import { Window } from "@/components/window";
import { OrbitalNavigation } from "@/components/orbital-navigation";
import { paths, translate, type Section } from "@/i18n";

export function HomePage({ language }: { language: Language }) {
  const text = translate(language);
  const rows = Object.entries(orbit).filter(([, value]) => value.trim() !== "");
  const posts = latestPosts(language);
  return (
    <main lang={language} className="site-main">
      <section className="stage" aria-label={text.presentation}>
        <div className="introduction"><h1 className="wm">{site.name}</h1>
          <p className="tag">{text.tagline}</p>
          {home[language].intro.trim() && <p className="intro">{home[language].intro}</p>}
        </div>
        <OrbitalNavigation language={language} />
      </section>
      <div className="blocks">
        {rows.length > 0 && <Window title={text.windowTitles.orbit} className="b-orb" barStart="orbit-bar-start" barEnd="orbit-bar-end"><dl className="orb-row">{rows.map(([key, value]) => <div key={key}><dt>{text[key as keyof typeof orbit]}</dt><dd>{value}</dd></div>)}</dl></Window>}
        {posts.length > 0 && <Window title={text.windowTitles.grimoire} className="b-grm" barStart="grimoire-bar-start" barEnd="grimoire-bar-end"><div className="posts">{posts.map(post => <article key={post.id}><h2>{post.title}</h2><time dateTime={post.date}>{post.date}</time><p>{post.description}</p></article>)}</div><Link className="content-link" to={paths[language].grimoire}>{text.grimoireLink}</Link></Window>}
        <Window title={text.windowTitles.board} className="b-tab" barStart="board-bar-start" barEnd="board-bar-end"><p>{text.boardSoon}</p></Window>
        <Window title={text.windowTitles.project} className="b-prj"><div className="pbody"><h2>{project.title}</h2><p>{project[language].description}</p><a className="content-link" href={project.repo} target="_blank" rel="noopener">{text.repo}</a></div></Window>
        <Window title={text.windowTitles.links} className="b-soc" barStart="orbit-bar-start" barEnd="grimoire-bar-start">{socialLinks.map(link => <a key={link.url} className="soc" href={link.url} target="_blank" rel="noopener">{link.title}</a>)}</Window>
      </div>
    </main>
  );
}

export function PlaceholderPage({ language, section }: { language: Language; section: Exclude<Section, "home"> }) {
  const text = translate(language);
  return <main lang={language} className="site-main placeholder"><h1>{text.labels[section]}</h1><Window title={text.labels[section]}><p>{text.construction}</p></Window></main>;
}

export function ArticlePage({ post }: { post: Post }) {
  return (
    <main lang={post.language} className="site-main article-page">
      <article>
        <h1>{post.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
      <Link
        to={post.language === "es" ? "/en/grimoire/test-post" : "/es/grimoire/test-post"}
        lang={post.language === "es" ? "en" : "es"}
      >
        {post.language === "es" ? "English" : "Español"}
      </Link>
    </main>
  );
}
