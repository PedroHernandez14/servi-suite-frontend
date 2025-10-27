"use client";
import React, { Fragment, useEffect, useState } from "react";
import {
    actiontype,
    createAndViewProps,
    dataCapsuleType,
    elementType, inputParents,
    Option,
    selectType,
} from "@/app/_components/types";
import { CONNECTION } from "../../../services/Connection";
// @ts-ignore
import DatePicker from "react-datepicker";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import Select from "react-select";
import LoadingIcon from "@/app/_components/Loading";
import Link from "next/link";

const CreateAndView = ({
  title,
  fetchRoutes,
  intoModal,
  close,
  actionPostSubmit,
}: createAndViewProps) => {
  const router = useRouter();

  const [isFetching, setIsFetching] = useState<boolean>(true);
  const [elements, setElements] = useState<elementType[]>();
  const [dataCapsules, setDataCapsules] = useState<dataCapsuleType[] | undefined>();
  const [selectedOption, setSelectedOption] = React.useState<Option | null>(
    null
  );
  const [topButtons, setTopButtons] = useState([]);
  const [ showInputs, setShowInputs]  = useState<inputParents[]>();
  const [firstCharge, setFirstCharge] = useState<boolean>(true);
  const hasSaveButton = fetchRoutes.post !== undefined

  useEffect(() => {
    if (elements === undefined) {
      const principalFetch = async (): Promise<void> =>
        await CONNECTION("get", fetchRoutes.get)
          .then((res) => {
            if (res.status === 200) {
              setElements(res.data.fields ? res.data.fields : res.data);
              setTopButtons(res.data.buttons ? res.data.buttons : []);
              setShowInputs(res.data.parents ? res.data.parents : [])
            } else {
              console.log(res);
            }
          })
          .catch((err) => console.log(err));

      principalFetch();
    } else {

        if (firstCharge) {

            // Aqui seteamos el arreglo que se va a mandar a través del request, respetando la nomenclatura key-contenido
            setDataCapsules(elements!.map((element: elementType) => ({
                        [element.id]: element.value ? element.value : element.content,
                    }))
            );
            setFirstCharge(false)
        }

      setTimeout(() => {
        setIsFetching(false);
      }, 1000);
    }
  }, [elements]);

  const handleChange = async (
      key: string, value: any, relationship: any, element: elementType  ): Promise<void> => {
    let temporalDataCapsule = dataCapsules!.map((element) => {
      if (Object.keys(element)[0] === key) {
        return { [key]: value };
      }
      return element;
    });

    //aqui verificamos las relaciones
    if (relationship) {
      switch (relationship.action) {
        case "FUNC":
          const slaves = relationship.slave;
          const func = (await import(`@/app/_utils/${relationship.route}`))
            .default;

          if (element.action) {

              element.action.length == 1 ?  func(element, setElements, element.action[0].func.apiroute, {[key]: value}, element.action[0].func.aditionalData, dataCapsules, setDataCapsules) :
                  element.action.filter( (element: actiontype ) => element.trigger == value).map( (element : actiontype) => func(element, setElements, element.func.apiroute, {[key]: value}, element.func.aditionalData, dataCapsules, setDataCapsules) )

              setDataCapsules(
                  dataCapsules!.map((element) => {
                      if (Object.keys(element)[0] === key) {
                          return { [key]: value };
                      }
                      return element;
                  })
              );
          }else {

              const valueToSend = slaves.map((slaveKey: string) => {
                  const capsule = dataCapsules!.find((capsule: any) => Object.keys(capsule)[0] === slaveKey);
                  return {
                      slaveKey,
                      value: capsule ? capsule[slaveKey] : undefined,
                  };
              });

              valueToSend.map((slave: any) => {
                  const result = func(slave.value, value);
                  setDataCapsules(
                      temporalDataCapsule!.map((element: dataCapsuleType) => {
                          if (Object.keys(element)[0] === slave.slaveKey) {
                              return { [slave.slaveKey]: result };
                          }
                          return element;
                      })
                  );
              });
              break;

          }

        case "SHOW":
          setShowInputs(showInputs!.map((element: inputParents) => relationship.slave.includes(element.parent_id) ? { ...element, status: value } : element))
          break;
        default:
          setDataCapsules(
            dataCapsules!.map((element) => {
              if (Object.keys(element)[0] === key) {
                return { [key]: value };
              }
              return element;
            })
          );
      }
    } else {
      setDataCapsules(
        dataCapsules!.map((element) => {
          if (Object.keys(element)[0] === key) {
            console.log(value);
            return { [key]: value };
          }
          return element;
        })
      );
    }
  };

  const findElement = (inputs: any, element: any) => {
    return inputs!.find((input: inputParents) => input.parent_id === element)
  }

  const confirmEvent = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.preventDefault();

    Swal.fire({
      title: "¿Estás seguro?",
      text: "¿Deseas enviar los datos?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí, realizar ",
      cancelButtonText: "No, cancelar",
    }).then((result) => {
      if (result.isConfirmed) {
        submit();
      }
    });
  };

  const submit = async (): Promise<void> =>
    await CONNECTION(
      "post",
      fetchRoutes.post!,
      JSON.stringify(Object.assign({}, ...dataCapsules!))
    )
      .then((res) => {
        if (res.status === 200) {
          Swal.fire({
            title: res.data.modal_response.title,
            text: res.data.modal_response.message,
            icon: "success",
          }).then((resp) => {
            res.data.modal_response.redirectTo < 0 ? router.back() : null;
            actionPostSubmit();
          });
          console.log(res);
        } else if (res.status === 500) {
          Swal.fire({
            title: "Error",
            text: "Por favor, notifique al departamento de Sistemas",
            icon: "error",
          });
          console.log(res.data);
        } else {
          Swal.fire({
            title: res.data.title,
            text: res.data.message,
            icon: "warning",
          });
          console.log(res.data);
        }
      })
      .catch((err) => {
        Swal.fire({
          title: "¡Error!",
          text: "Se ha producido un error inesperado.",
          icon: "error",
        });
        console.log(err);
      });

  const renderElements = (element: elementType) => {
    switch (element.type) {
        // case 5:
        //     return <div className={'flex w-6/12 justify-center items-center px-6'}>
        //         <label htmlFor="" className={'w-full space-y-2'}>
        //             <span className={'text-xl font-bold'}>
        //                 {element.title}
        //             </span>
        //             <input type="file" className={'px-6 py-2 w-full rounded border border-semi-gray shadow'}
        //                    value={dataCapsules!.find((capsule: any) => Object.keys(capsule)[0] === element.id)[element.id]}
        //                    onChange={(e) => handleChange(element.id, e, element.relationship ? element.relationship : null, true)}
        //             />
        //         </label>
        //     </div>
      case 8:
        return <div className={"flex w-6/12 justify-center items-center px-6"}>
          <label htmlFor="" className={"w-full space-y-2"}>
            <span className={"text-xl font-bold"}>{element.title}</span>
            <textarea disabled={element.disable}
                      className={`px-6 py-2 w-full rounded border border-semi-gray shadow ${
                          element.disable ? "text-gray/75" : ""
                      }`}
                      placeholder={element.placeholder}
                      value={
                        dataCapsules!.find(
                            (capsule: any) => Object.keys(capsule)[0] === element.id
                        )[element.id]
                      }
                      onChange={(e) =>
                          handleChange(
                              element.id,
                              e.target.value,
                              element.relationship ? element.relationship : null,
                              element
                          )
                      }
            />
          </label>
        </div>;
      case 7:
        return ( findElement(showInputs, element.id)!.status &&
            <div className={"flex w-6/12 justify-center items-center px-6"}>
              <label htmlFor="" className={"w-full space-y-2"}>
                <span className={"text-xl font-bold"}>{element.title}</span>
                <input
                    disabled={element.disable}
                    type="text"
                    className={`px-6 py-2 w-full rounded border border-semi-gray shadow ${
                        element.disable ? "text-gray/75" : ""
                    }`}
                    placeholder={element.placeholder}
                    value={
                      dataCapsules!.find(
                          (capsule: any) => Object.keys(capsule)[0] === element.id
                      )[element.id]
                    }
                    onChange={(e) =>
                        handleChange(
                            element.id,
                            e.target.value,
                            element.relationship ? element.relationship : null,
                            element
                        )
                    }
                />
              </label>
            </div>
            );
            case 6:
            return ( findElement(showInputs, element.id)!.status &&
            <div className={"flex w-6/12 justify-center items-center px-6"}>
              <label htmlFor="" className={"w-full space-y-2"}>
                <span className={"text-xl font-bold"}>{element.title}</span>
                <Select
                    isMulti={element.isMulti}
                    defaultValue={
                      element.content.map((item: selectType) => ({
                        value: item.value,
                        label: item.option,
                      }))[element.value - 1]
                    }
                    isDisabled={element.disable}
                    options={element.content.map((item: selectType) => ({
                      value: item.value,
                      label: item.option,
                    }))}
                    name={element.id}
                    styles={{
                      control: (baseStyles) => ({
                        ...baseStyles,
                        background: "white",
                        borderColor: "#989898",
                      }),
                      placeholder: (base) => ({
                        ...base,
                        color: "#465365",
                      }),
                      dropdownIndicator: (base) => ({
                        ...base,
                        color: "#465365",
                      }),
                    }}
                    placeholder={element.placeholder}
                    onChange={(e) => {
                      if (element.isMulti) {
                        handleChange(
                            element.id,
                            e,
                            element.relationship ? element.relationship : null,
                            element
                        );
                      } else {
                        handleChange(
                            element.id,
                            e.value,
                            element.relationship ? element.relationship : null,
                            element
                        );
                      }
                    }}
                />
              </label>
            </div>
            );
            case 5:
            <div className="flex items-center justify-center w-6/12 px-6">
              <label htmlFor="" className="w-full space-y-2">
                <span className="text-xl font-bold">{element.title}</span>
                <input
                    disabled={element.disable}
                    type="checkbox"
                    className={`px-6 py-2 w-full rounded border border-semi-gray shadow ${
                        element.disable ? "text-gray/75" : ""
                    }`}
                    placeholder={element.placeholder}
                    value={
                      dataCapsules!.find(
                          (capsule: any) => Object.keys(capsule)[0] === element.id
                      )[element.id]
                    }
                    onChange={(e) =>
                        handleChange(
                            element.id,
                            e.target.value,
                            element.relationship ? element.relationship : null,
                            element
                        )
                    }
                />
              </label>
            </div>;
            case 4:
            return (
            <div className={"flex w-6/12 justify-center items-center px-6"}>
              <label htmlFor="" className={"w-full space-y-2"}>
                <span className={"text-xl font-bold"}>{element.title}</span>
                <Select
                    isMulti={element.isMulti}
                    defaultValue={
                      element.content.map((item: selectType) => ({
                        value: item.value,
                        label: item.option,
                      }))[element.value - 1]
                    }
                    isDisabled={element.disable}
                    options={element.content.map((item: selectType) => ({
                      value: item.value,
                      label: item.option,
                    }))}
                    name={element.id}
                    styles={{
                      control: (baseStyles) => ({
                        ...baseStyles,
                        background: "white",
                        borderColor: "#989898",
                      }),
                      placeholder: (base) => ({
                        ...base,
                        color: "#465365",
                      }),
                      dropdownIndicator: (base) => ({
                        ...base,
                        color: "#465365",
                      }),
                    }}
                    placeholder={element.placeholder}
                    onChange={(e) => {
                      if (element.isMulti) {
                        handleChange(
                            element.id,
                            e,
                            element.relationship ? element.relationship : null,
                            element
                        );
                      } else {
                        handleChange(
                            element.id,
                            e.value,
                            element.relationship ? element.relationship : null,
                            element
                        );
                      }
                    }}
                />
              </label>
            </div>
            );
            case 3:
            return (
            <div className={"flex w-6/12 justify-center items-center px-6"}>
              <label htmlFor="" className={"w-full space-y-2"}>
                <span className={"text-xl font-bold"}>{element.title}</span>
                <input
                    disabled={element.disable}
                    type="text"
                    className={`px-6 py-2 w-full rounded border border-semi-gray shadow ${
                        element.disable ? "text-gray/75" : ""
                    }`}
                    placeholder={element.placeholder}
                    value={
                      dataCapsules!.find(
                          (capsule: any) => Object.keys(capsule)[0] === element.id
                      )[element.id]
                    }
                    onChange={(e) =>
                        handleChange(
                            element.id,
                            e.target.value,
                            element.relationship ? element.relationship : null,
                            element
                        )
                    }
                />
              </label>
            </div>
            );
            case 2:
            return (
            <div className={"flex w-6/12 justify-center items-center px-6"}>
              <label htmlFor="" className={"flex flex-col w-full space-y-2"}>
                <span className={"text-xl font-bold"}>{element.title}</span>
                <DatePicker
                    disabled={element.disable}
                    className={`appearance-none px-6 py-2 rounded border border-semi-gray shadow w-full ${
                        element.disable ? "text-gray/75" : ""
                    }`}
                    dateFormat="dd/MM/yyyy"
                    selected={
                      dataCapsules!.find(
                          (capsule: any) => Object.keys(capsule)[0] === element.id
                      )[element.id]
                    }
                    onChange={(e: any) =>
                        handleChange(
                            element.id,
                            e,
                            element.relationship ? element.relationship : null,
                            element
                        )
                    }
                />
              </label>
            </div>
            );
            case 1:
            return (
            <div className={"flex flex-col w-6/12 justify-center px-6"}>
              <label htmlFor="" className={"flex flex-col w-full space-y-2"}>
              <span className={"text-xl font-bold text-blueGray-500"}>
                {element.title}
              </span>
                <select
                    disabled={element.disable}
                    className={
                      "appearance-none px-6 py-2 rounded bg-white border border-semi-gray shadow"
                    }
                    name={element.id}
                    onChange={(e) =>
                        handleChange(
                            element.id,
                            e.target[e.target.selectedIndex].value,
                            element.relationship ? element.relationship : null,
                            element
                        )
                    }
                >
                  <option
                      value={!element.placeholder ? "" : element.value}
                      selected
                  >
                    {element.placeholder}
                  </option>
                  {element.content.map((select: elementType) => (
                      <option id={select.option} value={select.value}>
                        {select.option}
                      </option>
                  ))}
                </select>
              </label>
            </div>
            );
            }
            };
            return isFetching ? (
            <div>
              <LoadingIcon
                  style={
                    "grid h-full w-full justify-center place-content-middle place-content-center"
                  }
              />
            </div>
            ) : (
            <div className={"h-full w-full rounded-xl bg-white shadow-xl"}>
              <div className={"flex flex-wrap h-full w-full shadow-inner"}>
                <section
                    className={
                      "flex items-center h-1/6 p-4 bg-white-gray w-full rounded-t-xl shadow"
                    }
                >
                  <section className={"w-3/12 "}>
                    <span className={"text-2xl py-4"}>{title}</span>
                  </section>
                  <div
                      className={
                        "flex flex-wrap w-9/12 items-center text-center justify-end space-x-4 "
                      }
                  >
                    {topButtons ? (
                        topButtons.map((button) => {
                          switch (button.type) {
                            case 7:
                              return (
                                  <div
                                      className={`${button.color} ${button.size} text-white font-semibold`}
                                  >
                                    <button onClick={(e) => console.log("hola")}>
                                      {button.title}
                                    </button>
                                  </div>
                              );
                            default:
                              return (
                                  <Link
                                      href={button.route}
                                      className={`${button.color} ${button.size}`}
                                  >
                        <span className={"text-white font-semibold"}>
                          {button.title}
                        </span>
                                  </Link>
                              );
                          }
                        })
                    ) : (
                        <Fragment></Fragment>
                    )}
                  </div>
                </section>

                <div className={"flex flex-wrap h-4/6 w-full py-5 overflow-y-scroll "}>
                  {elements!.map((element: elementType) => renderElements(element))}
                </div>

                <section
                    className={
                      "flex w-full items-center justify-end py-5 px-4  shadow-xl rounded-b-xl bg-light-gray space-x-4"
                    }
                >
                  <div
                      className={
                          "bg-semi-gray px-6 py-2 rounded hover:text-white transition ease-in-out delay-0 " +
                          "hover:-translate-y-0.5 hover:font-semibold hover:bg-red-800"
                      }
                      onClick={() => (intoModal ? close() : router.back())}
                  >
                    <span className={"text-white font-semibold"}>Regresar</span>
                  </div>
                    {hasSaveButton ? <div
                        className={
                            "bg-unimar-blue px-6 py-2 rounded hover:bg-green-600 hover:text-white" +
                            " transition ease-in-out delay-0 hover:-translate-y-0.5 hover:font-medium focus:bg-green-700"
                        }
                        onClick={(e) => confirmEvent(e)}
                    >
                        <span className={"text-white font-semibold"}>Guardar</span>
                    </div> : <Fragment></Fragment>}

                </section>
              </div>
            </div>
            );
};

export default CreateAndView;
