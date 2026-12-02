import { useRouteError } from "react-router-dom";
const Error = () => {
  const error = useRouteError();
  return (
    <>
    <h1>404 Error</h1>
    <p>{error.message}</p>
    </>
  );
};

export default Error;