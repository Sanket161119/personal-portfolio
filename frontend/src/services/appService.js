import httpLayer from "./httpClient";
import { HOME_DATA, ABOUT_DATA, WORK_LIST, WORK_DETAILS, CONTACT } from "../config/appConfig";

const appService = {
  getHomeData: (config = {}) => httpLayer.getRequest(HOME_DATA, config),
  getAboutData: (config = {}) => httpLayer.getRequest(ABOUT_DATA, config),
  getWorkList: (config = {}) => httpLayer.getRequest(WORK_LIST, config),
  getWorkDetails: (slug, config = {}) =>
    httpLayer.getRequest(WORK_DETAILS.replace("{slug}", encodeURIComponent(slug)), config),
  sendContact: (formData) => 
    httpLayer.postRequest(CONTACT, formData, { timeout: 20000 }),
};

export default appService;
