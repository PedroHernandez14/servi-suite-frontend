"use client";
import React, {useContext, useEffect, useState} from "react";
import Link from "next/link";
import Image from 'next/image'
import { AuthContext } from "../../../context/AuthProvider";
import Loading from "../../../pages/Loading";
import { Accordion, AccordionItem } from "@nextui-org/react";
import {CONNECTION} from "../../../services/Connection";
import {group, sidebarElements} from "@/app/_components/types";

const TableroLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {

  const { canAccess, logout, isLoading, setLoading } = useContext(AuthContext);
  const [sidebar, setSidebar] = useState<sidebarElements[]>([]);

  useEffect(() => {

    setLoading(true)
    const fetch = async (): Promise<void> => await CONNECTION('post', 'plugin/extension/auth/sidebar')
        .then( res => {

          if (res.status === 200){
            setSidebar(res.data);
          }


        })
        .catch(err => console.log(err))
        .finally(() => setLoading(false))

    fetch()


  }, []);
  return isLoading ? (
    <Loading />
  ) : (
    <main className={"flex h-screen w-full bg-light-gray shadow-2xl"}>
      <section className={"w-1/5 p-4 z-10 "}>
        <div
          className={
            "flex flex-col w-full h-full bg-white shadow-2xl  rounded-xl items-top justify-start border border-semi-gray "
          }
        >
          <div
              className={
                "flex flex-col w-full h-1/6  items-center justify-center shadow-inner  "
              }
          >
            <span>
                <Image
                    src={"/logo.png"}
                    height={60}
                    width={60}
                    alt={'LOGO'}
                />
            </span>
            <div className={'flex flex-wrap h-0.5 w-full px-4 hidden '}>
              <div className={'w-2/12 bg-unimar-blue'}></div>
              <div className={'w-2/12 bg-unimar-alternative'}></div>
              <div className={'w-2/12 bg-unimar-secondary'}></div>
              <div className={'w-2/12 bg-unimar-action'}></div>
              <div className={'w-4/12 bg-unimar-action-light'}></div>
              <div className={'w-4/12 bg-green-500'}></div>
            </div>
            <span>Tablero</span>
          </div>
          <div
              className={
                "flex flex-col h-4/5 justify-center overflow-y-auto bg-white-gray items-center shadow-xl rounded-3xl border-t border-b border-light-gray"
              }
          >

            <ul>
              {sidebar.map(element => {
                if (element.route) {
                  return <Link href={element.route} key={element.route}>
                    <li className={'my-4 font-medium cursor-pointer transition transform hover:-translate-y-1' +
                        ' motion-reduce:transition-none motion-reduce:hover:transform-none hover:font-semibold hover:bg-neutral-200 p-1 rounded-lg px-3'}>
                      {element.name}
                    </li>
                  </Link>
                }
                return <div>
                  <li className={"my-4 p-1 rounded-lg hover:bg-neutral-200"}>
                    <Accordion>
                      <AccordionItem
                        key={element.route}
                        title={element.name}
                        className={
                          "font-medium transition transform hover:-translate-y-1 motion-reduce:transition-none" +
                            " motion-reduce:hover:transform-none hover:font-semibold"
                        }>

                        <ul>
                          {element.group.map( ( elementGroup : group ) => <li
                              key={elementGroup.title+elementGroup.route}
                              className={
                                  "cursor-pointer transition transform hover:-translate-y-1 " +
                                  "motion-reduce:transition-none motion-reduce:hover:transform-none hover:font-semibold  p-1 rounded-lg px-4"
                              }
                          >
                            <Link
                                key={elementGroup.route+elementGroup.icon}
                                href={elementGroup.route}
                                className={"m-2 ml-4"}>
                              {elementGroup.title}
                            </Link>
                          </li>)}
                        </ul>
                      </AccordionItem>
                    </Accordion>
                  </li>
                </div>
              })}
            </ul>
          </div>
          <div
            className={"flex flex-col h-1/6 justify-center items-start px-4"}
          >
            <div
              className={
                "flex cursor-pointer hover:bg-light-gray w-full justify-center rounded-lg p-2 transition ease-in-out delay-150 hover:-translate-y-1"
              }
            >
              <span
                className={"font-semibold text-lg"}
                onClick={() => logout!()}
              >
                Cerrar sesión
              </span>
            </div>
          </div>
        </div>
      </section>

      <div
        className={
          "absolute z-0 w-full bg-unimar-blue rounded-b-2xl h-72 justify-start"
        }
      ></div>

      <section className={"flex w-4/5 z-20 h-screen"}>
        <div className={"flex flex-col w-full h-full overflow-y-auto "}>
          {children}
        </div>
      </section>
    </main>
  );
};

export default TableroLayout;
