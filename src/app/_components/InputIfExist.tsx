"use client";
import { inputIfExistProp, fetchRoutesType } from "./types";
import { CONNECTION } from "../../../services/Connection";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import CreateAndView from "./createAndView";
import {
  Modal,
  ModalContent,
  ModalBody,
  useDisclosure,
} from "@nextui-org/react";

const InputIfExist = ({
  title,
  route,
  value,
  selected,
  setSelected,
  handleChange,
  className,
}: inputIfExistProp) => {
  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();

  const fetchRoutes: fetchRoutesType = {
    get: "plugin/extension/ceu/person/creation/data",
    post: "plugin/extension/ceu/person/create",
  };

  const fetchData = () => {
    setSelected(false);
    CONNECTION(
      "post",
      route,
      JSON.stringify({ identification_value: value })
    ).then((res) => {
      if (res.status >= 400) {
        Swal.fire({
          title: res.data.message.title,
          icon: "warning",
          showConfirmButton: true,
          confirmButtonText: "Crear Persona",
          showCancelButton: true,
          cancelButtonText: "Cancelar",
          reverseButtons: true,
        }).then((action) => {
          if (action.isConfirmed) {
            onOpen();
          }
        });
      } else {
        setSelected(true);
      }
    });
  };

  return (
    <div className={className}>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        placement="top-center"
        size="5xl"
        className="h-4/5"
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalBody className="p-3">
                <CreateAndView
                  title="Crear Persona"
                  fetchRoutes={fetchRoutes}
                  close={onClose}
                  intoModal
                  actionPostSubmit={() => {
                    setSelected(false);
                    return undefined;
                  }}
                />
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
      <span className={"ps-3 text-xl text-gray font-semibold"}>{title}</span>
      <div className="flex items-center justify-center px-3 gap-5">
        <input
          value={value}
          onChange={handleChange}
          className="p-2 bg-white border rounded border-gray"
        />
        <button
          className="p-3 font-bold text-white uppercase bg-green-400 rounded"
          onClick={fetchData}
        >
          Buscar
        </button>
      </div>
    </div>
  );
};

export default InputIfExist;
