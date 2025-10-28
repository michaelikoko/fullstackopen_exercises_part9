import { assertNever, type CoursePart } from "../types";

interface ContentProps {
  courseParts: CoursePart[]
}

const Content = ({ courseParts }: ContentProps) => {
  return (
    <>
      {
        courseParts.map((part) => {
          switch (part.kind) {
            case "basic":
              return (
                <>
                  <strong>{part.name} {part.exerciseCount}</strong>
                  <p>{part.description}</p>
                </>
              )
            case "group":
              return (
                <>
                  <strong>{part.name} {part.exerciseCount}</strong>
                  <p>{part.groupProjectCount}</p>
                </>
              )
            case "background":
              return (
                <>
                  <strong>{part.name} {part.exerciseCount}</strong>
                  <p>{part.description}</p>
                  <p>{part.backgroundMaterial}</p>
                </>
              )
            case "special":
              return (
                <>
                  <strong>{part.name} {part.exerciseCount}</strong>
                  <p>{part.description}</p>
                  <p>
                    {part.requirements.map((requirement) => (
                      <span>{requirement}, </span>
                    ))}
                  </p>
                </>
              )
            default:
              return assertNever(part);
          }
        })
      }
    </>
  )
}

export default Content;