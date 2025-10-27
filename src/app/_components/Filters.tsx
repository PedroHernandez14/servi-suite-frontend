import React, {useState} from 'react';
import {filterElement, filtersProps, valuesToSend} from "@/app/_components/types";
import {element} from "prop-types";
import Select from "react-select";

const Filters = ({filterElements, setFilters, searchTrigger, searchRef} : filtersProps) => {

    const [localFilters, setLocalFilters] = useState<{ [key: string]: string }>({});

    const onChange = (filter: valuesToSend) => {
        setLocalFilters(prevState => ({...prevState, [filter.unique_id]: filter.value}))
        setFilters(prevState => ({...prevState, [filter.unique_id]: filter.value}))
    }

    const renderContent = (element : filterElement ) => {
        const currentValue = localFilters[element.unique_id] || "";

        switch (element.type) {
            case 1:
                return <Select options={element.skeletonElement.valueFilters}
                               className={'z-50 border-t-2 border-semi-gray rounded font-medium w-full'}
                               defaultValue={element.skeletonElement.valueFilters?.filter(el => el.default)}
                               value={element.skeletonElement.valueFilters?.find(option => option.value === currentValue) || null}
                               onChange={e => onChange({value: e!.value, unique_id: element.unique_id})}
                />
            case 2:
                return <input type="date" className={'w-full h-10 border-t-2 border-semi-gray rounded px-4 shadow'}
                              placeholder={element.skeletonElement.placeholder} value={currentValue}
                              onChange={e => (onChange({value: e.target.value, unique_id: element.unique_id}))}/>
            default:
                return <input type="text" className={'w-full h-10 border-t-2 border-semi-gray rounded px-4 shadow'}
                              placeholder={element.skeletonElement.placeholder}
                              value={currentValue}
                              onChange={e => (onChange({value: e.target.value, unique_id: element.unique_id}))}
                />
        }
    }

    return (
        <div className={'grid grid-cols-6 bg-white rounded-lg h-full w-full'}>

            <div
                className={'flex col-start-1 col-end-6 rounded-lg bg-white-gray space-x-2 border border-light-gray shadow shadow-lg px-4 items-center '}>

                {filterElements.map( element => <div className={`flex flex-col bg-light-gray rounded items-center p-2 shadow-inner ${element.skeletonElement.size}`}>
                    <label htmlFor="status_id">
                        <span className={'font-medium'}>
                            {element.skeletonElement.label}
                        </span>
                    </label>

                    {renderContent(element)}

                </div>)}

            </div>

            <div className={'col-end-7 rounded-lg flex flex-col justify-center gap-y-2 px-2'}>

                <button
                    onClick={() => searchTrigger(!searchRef)}
                    className={'bg-unimar-action p-3 rounded font-medium text-white shadow shadow-sm transition ease-in-out delay-150 hover:-translate-y-1 normal-case'}>
                    Buscar
                </button>

                <button
                    onClick={() => {
                        setLocalFilters({})
                        setFilters([])
                        searchTrigger(!searchRef)
                    }}
                    className={'bg-unimar-third p-1 rounded font-medium text-white shadow shadow-sm transition ease-in-out delay-150 hover:-translate-y-1 normal-case '}>
                    Limpiar
                </button>

            </div>

        </div>
    );
};

export default Filters;