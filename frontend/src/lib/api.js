import api from "./axios";

 //=======Users==========
   export const registerUser = async(userData) => {
      const { data } = await api.post("/users/register", userData);
      return data;
   };

   export const guestLogin = async(userData) => {
      const { data } = await api.post("/users/guest", userData);
      return data;
   };

   export const loginUser = async(userData) => {
      const { data } = await api.post("/users/login", userData);
      return data;
   };


 //========= URL's ===========
   // Create URL
   export const createShortUrl = async (urlData) => {
      const { data } = await api.post("/urls/create", urlData);
      return data;
   };

   // View logged-in user's URLs
   export const getMyUrls = async () => {
   const { data } = await api.get("/urls/my-urls");
   return data;
   };

   // Update URL
   export const updateShortUrl = async (urlData) => {
      const { data } = await api.put("/urls/update", urlData);
      return data;
   };

   // Delete URL
   export const deleteShortUrl = async (urlData) => {
      const { data } = await api.delete("/urls/delete", {
         data: urlData,
      });
      return data;
   };