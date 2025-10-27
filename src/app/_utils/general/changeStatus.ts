
import {CONNECTION} from "../../../../services/Connection";
import Swal from "sweetalert2";
import {changeValueType} from "@/app/_components/types";

const changeStatus = async (route: string, value: changeValueType, routeIndex: string, type?: boolean) => {

    let elements: any = []

    const principalFetch = async (): Promise<void> => await CONNECTION('post', route, JSON.stringify(value))
        .then(res => {

            if (res.status === 200) {
                Swal.fire({
                    icon: "success",
                    title: res.data.modal_response.title,
                    showConfirmButton: false,
                    timer: 1000
                })
            } else {
                Swal.fire({
                    title: res.data.modal_response.title,
                    text: res.data.modal_response.message,
                    icon: 'error',
                    color: 'cancel'
                })
            }

        })
        .catch(err => console.log(err))

    principalFetch()

    const updateFetch = async (): Promise<void> => await CONNECTION(type ? 'post' : 'get', routeIndex)
        .then(res => {

            if (res.status === 200) {
                return res.data.elements
            }


        })
        .catch(err => console.log(err))

    updateFetch()

    return await updateFetch();
}

export default changeStatus