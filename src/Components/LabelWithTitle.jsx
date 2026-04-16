function LabelWithTitle({ title, body }) {
  return (
    <>
      {title && <h4>{title}</h4>}
      {body && <p className="details-s">{body}</p>}
    </>
  );
}

export default LabelWithTitle;
