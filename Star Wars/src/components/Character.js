const Character = ({ character }) => {
  const { name } = character;
  return (
    <article className="Character">
      <a href={`https://swapi.dev/api/people/?search=${name}`}>
        {name}
      </a>
    </article>
  );
};

export default Character;
