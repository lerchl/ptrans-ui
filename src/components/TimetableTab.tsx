import { useCallback, useEffect, useState } from "react";
import type { FetchAndHandleFunction } from "../App";
import type { DioDto, LioDto } from "../model";

const BASE_URL_DATA = import.meta.env.VITE_BASE_URL_DATA;

interface ITimetableTabProps {
    fetchAndHandle: FetchAndHandleFunction
};

export const TimetableTab = ({ fetchAndHandle }: ITimetableTabProps) => {

    const [dios, setDios] = useState<DioDto[]>([]);
    const [lios, setLios] = useState<LioDto[]>([]);

    const [provider, setProvider] = useState<string>("");
    const [station, setStation] = useState<string>("");
    const [line, setLine] = useState<string>("");
    const [direction, setDirection] = useState<string>("");

    const addingDio = station.trim().length > 0 || direction.trim().length > 0;
    const addNewTitle = addingDio
        ? "Add new DIO (departure of interest)"
        : "Add new LIO (line of interest)";
    const addNewButtonText = addingDio ? "Add DIO" : "Add LIO";

    const getDios = useCallback(() =>
        fetchAndHandle<DioDto[]>({ fetchF: () => fetch(`${BASE_URL_DATA}/dio`), handleF: json => setDios(json!) }), [fetchAndHandle]);
    const getLios = useCallback(() =>
        fetchAndHandle<LioDto[]>({ fetchF: () => fetch(`${BASE_URL_DATA}/lio`), handleF: json => setLios(json!) }), [fetchAndHandle]);

    useEffect(() => {
        getDios();
        getLios();
    }, [getDios, getLios]);

    const deleteDio = (id: string) => fetchAndHandle<void>({
        fetchF: () => fetch(`${BASE_URL_DATA}/dio/${id}`, {
            method: "DELETE"
        }),
        handleF: () => getDios()
    });

    const deleteLio = (id: string) => fetchAndHandle<void>({
        fetchF: () => fetch(`${BASE_URL_DATA}/lio/${id}`, {
            method: "DELETE"
        }),
        handleF: () => getLios()
    });

    const postDio = () => fetchAndHandle<DioDto>({
        fetchF: () => fetch(`${BASE_URL_DATA}/dio`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ provider, station, line, direction })
        }),
        handleF: () => { clear(); getDios(); }
    });

    const postLio = () => fetchAndHandle<LioDto>({
        fetchF: () => fetch(`${BASE_URL_DATA}/lio`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ provider, line })
        }),
        handleF: () => { clear(); getLios(); }
    });

    const clear = () => {
        setProvider("");
        setStation("");
        setLine("");
        setDirection("");
    }

    return (
        <div className="space-y-3">
            <div className="overflow-auto border border-black bg-[#c0c0c0]">
                <table className="w-full border-collapse text-sm">
                    <thead>
                        <tr>
                            <th className="px-2 py-1 border-t-white border-l-white border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] text-left">Provider</th>
                            <th className="px-2 py-1 border-t-white border-l-white border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] text-left">Station</th>
                            <th className="px-2 py-1 border-t-white border-l-white border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] text-left">Line</th>
                            <th className="px-2 py-1 border-t-white border-l-white border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] text-left">Direction</th>
                            <th className="px-2 py-1 border-t-white border-l-white border-r-[#404040] border-b-[#404040] bg-[#c0c0c0] text-left">Verified</th>
                            <th className="px-2 py-1 border-t-white border-l-white border-r-[#404040] border-b-[#404040] bg-[#c0c0c0]">Delete</th>
                        </tr>
                    </thead>

                    <tbody>
                        {dios.map(dio => (
                            <tr key={dio.id}>
                                <td className="px-2 py-1 border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-white">{dio.provider}</td>
                                <td className="px-2 py-1 border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-white">{dio.station}</td>
                                <td className="px-2 py-1 border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-white">{dio.line}</td>
                                <td className="px-2 py-1 border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-white">{dio.direction}</td>
                                <td className="px-2 py-1 border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-white">-</td>
                                <td className="px-2 py-1 border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-white text-center">
                                    <button
                                        onClick={() => deleteDio(dio.id)}
                                        className="win98-btn text-xs px-2 py-0.5"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {dios.length > 0 && lios.length > 0 && (
                            <tr aria-hidden="true">
                                <td colSpan={6} className="p-0 bg-white">
                                    <div className="h-0 border-t border-t-[#808080] border-b border-b-white mx-1 my-1" />
                                </td>
                            </tr>
                        )}

                        {lios.map(lio => (
                            <tr key={lio.id}>
                                <td className="px-2 py-1 border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-white">{lio.provider}</td>
                                <td className="px-2 py-1 border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-white">-</td>
                                <td className="px-2 py-1 border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-white">{lio.line}</td>
                                <td className="px-2 py-1 border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-white">-</td>
                                <td className="px-2 py-1 border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-white">{lio.verified ? "y" : "n"}</td>
                                <td className="px-2 py-1 border-t-[#404040] border-l-[#404040] border-r-white border-b-white bg-white text-center">
                                    <button
                                        onClick={() => deleteLio(lio.id)}
                                        className="win98-btn text-xs px-2 py-0.5"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="border border-black bg-[#c0c0c0] p-2 space-y-2">
                <p className="text-sm font-bold">{addNewTitle}</p>

                {/* First row: Provider + Station */}
                <div className="grid grid-cols-2 gap-2">
                    <select
                        value={provider}
                        onChange={e => setProvider(e.target.value)}
                        className="win98-input"
                    >
                        <option value="" disabled>Select provider</option>
                        <option value="Wiener Linien">Wiener Linien</option>
                        <option value="OEBB">ÖBB</option>
                    </select>

                    <input
                        placeholder="Station"
                        value={station}
                        onChange={e => setStation(e.target.value)}
                        className="win98-input"
                    />
                </div>

                {/* Second row: Line + Direction */}
                <div className="grid grid-cols-2 gap-2">
                    <input
                        placeholder="Line"
                        value={line}
                        onChange={e => setLine(e.target.value)}
                        className="win98-input"
                    />
                    <input
                        placeholder="Direction"
                        value={direction}
                        onChange={e => setDirection(e.target.value)}
                        className="win98-input"
                    />
                </div>

                <div className="flex justify-end gap-1">
                    <button onClick={addingDio ? postDio : postLio} className="win98-btn mt-2">{addNewButtonText}</button>
                    <button onClick={clear} className="win98-btn mt-2">Clear</button>
                </div>
            </div>
        </div>
    );
}
