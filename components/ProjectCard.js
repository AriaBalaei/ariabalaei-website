export default function ProjectCard({ title, desc, url }) {
  return (
    <a className="card" href={url}>
      <div className="card-thumb" aria-hidden>✨</div>
      <div className="card-body">
        <h3>{title}</h3>
        <p>{desc}</p>
      </div>
    </a>
  )
}
