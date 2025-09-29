import { useMutation } from "@tanstack/react-query";
import { main_post_query_hof } from "../main_query_hoc";
import { loginRoute } from "../apiRoutes";
// import { useState } from "react"

export const useLoginUser = () => {
  // const [data, setdata] = useState()

  return useMutation({
    mutationFn: (formdata) => main_post_query_hof(loginRoute, formdata),
    onSuccess: (data) => {
      // setdata(data)
      // console.log(data)
      if (data.token) {
        localStorage.setItem("authToken", data.token);
        window.dispatchEvent(new Event("storage"));
      }
    },
  });
};
