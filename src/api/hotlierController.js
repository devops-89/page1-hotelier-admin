import { securedHotlierApi } from "./config";

export const HotlierController = {
  addHotel: async (data) => {
    try {
      const isFormData = data instanceof FormData;

      const config = {
        headers: isFormData
          ? { "Content-Type": "multipart/form-data" }
          : { "Content-Type": "application/json" },
      };

      const result = await securedHotlierApi.post(
        "/hotelier/add-hotel",
        data,
        config
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
  getHotels: async () => {
    try {
      const result = await securedHotlierApi.get("/hotelier/fetch-all-hotel");
      return result;
    } catch (error) {
      throw error;
    }
  },
  updateHotel: async (id, data) => {
    try {
      const result = await securedHotlierApi.post(
        `/hotelier/hotel-update?hotel_id=${id}`,
        data
      );
      return result;
    } catch (error) {
      throw error;
    }
  },
  addRoom: async (data) => {
    try {
      const isFormData = data instanceof FormData;

      const config = {
        headers: isFormData
          ? { "Content-Type": "multipart/form-data" }
          : { "Content-Type": "application/json" },
      };

      const result = await securedHotlierApi.post(
        "/hotelier-room-types/add-room",
        data,
        config
      );
      return result;
    } catch (error) {
      throw error;
    }


  },
  roomsByHotelId:async(id)=>{
    try{
         let result=await securedHotlierApi.get(`hotelier-room-types/rooms?hotelId=${id}`);
         return result;
    }
    catch(error){
      throw error;
    }
  },
  generateInventory:async (data)=>{
    try{
       let result=await securedHotlierApi.post("hotelier-room-types/generate-inventory",data);
       return result;
    }
    catch(error){
      throw error;
    }
  }

  
};
