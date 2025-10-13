const Router = {
  push(path) {
    location.hash = path;
  },
  back() {
    history.back();
  },
};

export { Router };
