import { ArrowUpRight, Download } from "@ebobo/ui/icons";
import { archive, version } from "./access";
import { changelog, releaseDate, releases, releaseUrl } from "./changelog";
import { href } from "./links";
import { InlineText } from "./ui";

export function Changelog() {
  return releases.map((release, i) => {
    const { id, title } = changelog.sections[i];
    return (
      <article key={id} className="change-release" aria-labelledby={id}>
        <header>
          <h2 id={id}><a href={"#" + id}>{title}</a></h2>
          <time dateTime={release.date}>{releaseDate(release.date)}</time>
          <div className="change-links">
            {release.version === version && (
              <a download href={href("/" + archive)}><Download size={14} /> Скачать .tgz</a>
            )}
            <a href={releaseUrl(release.version)}>GitHub <ArrowUpRight size={14} /></a>
          </div>
        </header>
        {release.version === "0.5.0" && (
          <a className="change-gradient" href={href("/gradient/")}>
            <span>Открыть генератор градиентов <ArrowUpRight size={16} /></span>
          </a>
        )}
        {release.groups.map(group => (
          <section key={group.title}>
            <h3>{group.title}</h3>
            <dl>
              {group.changes.map(([name, path, text]) => (
                <div key={path + name}>
                  <dt><a href={import.meta.env.BASE_URL + path.slice(1)}>{name} <ArrowUpRight size={13} /></a></dt>
                  <dd><InlineText>{text}</InlineText></dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </article>
    );
  });
}
