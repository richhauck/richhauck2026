import type { Project } from "#/types/project";
import { type FC } from "react";

interface MediaThumbProps {
  props: Project;
  index?: number;
}

const WorkThumb: FC<MediaThumbProps> = ({ props, index = 0 }) => {
  return (
    <a
      href={`/portfolio/${props.id}`}
      style={{
        animation: `fadeInUp 0.5s ease-out both`,
        animationDelay: `${index * 0.2}s`,
        color: `var(--color-text)`,
        textDecoration: "none",
        margin: "0 auto",
      }}
    >
      <figure>
        <img src={props.imageUrl} alt={props.name} />
        <figcaption>
          <h3>{props.name}</h3>
          <ul className="pills">
            {props.categories.map((category) => (
              <li key={category} className="pill">
                {category}
              </li>
            ))}
          </ul>
        </figcaption>
      </figure>
    </a>
  );
};

export default WorkThumb;
