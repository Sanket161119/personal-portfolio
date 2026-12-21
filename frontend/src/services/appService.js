import httpLayer from "./httpClient";
import { HOME_DATA, ABOUT_DATA, WORK_LIST, WORK_DETAILS, CONTACT } from "../config/appConfig";

const appService = {
  getHomeData: () => httpLayer.getRequest(HOME_DATA),
  getAboutData: () => httpLayer.getRequest(ABOUT_DATA),
  getWorkList: () => httpLayer.getRequest(WORK_LIST),
  getWorkDetails: (slug) =>
    httpLayer.getRequest(WORK_DETAILS.replace("{slug}", encodeURIComponent(slug))),
  sendContact: (formData) => 
    httpLayer.postRequest(CONTACT, formData, { timeout: 20000 }),
};

export default appService;
