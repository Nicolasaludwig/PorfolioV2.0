import { PortfolioModel } from "./models/PortfolioModel.js";
import { PortfolioView } from "./views/PortfolioView.js";
import { PortfolioController } from "./controllers/PortfolioController.js";

document.addEventListener("DOMContentLoaded", () => {
  const model = new PortfolioModel();
  const view = new PortfolioView();
  new PortfolioController(model, view);
});
