import { useEffect } from "react";
import { useSelector } from "react-redux";

const useFixedBody = () => {
  const bodyIsFixed = useSelector((state) => state.app.bodyIsFixed);
  useEffect(() => {
    if (bodyIsFixed) {
      return document.body.classList.add("fixed");
    }
    return document.body.classList.remove("fixed");
  }, [bodyIsFixed]);
};

export default useFixedBody;
