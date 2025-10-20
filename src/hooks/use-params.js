let globalState = {};

const useParams = () => {
  function setParams(newParams) {
    globalState = newParams;
  }

  function getParams() {
    return globalState;
  }

  return { getParams, setParams };
};

export default useParams;
