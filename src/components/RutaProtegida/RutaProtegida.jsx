import { Navigate } from "react-router-dom";
import{userAuthContext } from "../../context/AuthContext/useAuthContext";

export const RutaProtegida =({children}) => {
    const { user } = userAuthContext();

    if(!user){
        return <Navigate to="/" replace />
    }
    return children
}