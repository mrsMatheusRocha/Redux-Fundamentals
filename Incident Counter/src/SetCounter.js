import { useDispatch, useSelector } from "react-redux";
import { set } from "./actions";
import { useEffect, useState } from "react";

export const SetCounter = () => {
  const initialCount = useSelector(state => state.count)
  const dispatch = useDispatch();
  const [count, setCount] = useState(initialCount); 

  useEffect(() => {
    setCount(initialCount);
  }, [initialCount])

  return (
    <section className="controls">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          dispatch(set(count));
        }}
      >
        <label htmlFor="set-to">Set Count</label>
        <input id="set-to" type="number" value={count} onChange={e => setCount(e.target.value)}/>
        <input type="submit" />
      </form>
    </section>
  );
};
