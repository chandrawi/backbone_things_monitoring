import { onMount } from "solid-js";
import { useNavigate } from "@solidjs/router";
import { user_logout } from "bbthings_grpc/auth";
import { session, setSession, authServer, clearAuthToken, clearResourceToken } from "~/lib/store";

export default function Logout() {
  const navigate = useNavigate();

  onMount(async () => {
    // logout using user_id and auth_token then delete stored tokens and user id
    try {
      await user_logout(authServer(), {
        user_id: session().user ?? "",
        auth_token: authServer().auth_token
      });
      clearAuthToken();
      clearResourceToken();
      setSession({
        user: null,
        valid: false
      });
    }
    catch (error) {
      setSession({
        user: session().user,
        valid: false
      });
      console.error(error);
    }
    finally {
      navigate("/auth/login", { replace: true });
    }
  });

  return (<></>);
}
