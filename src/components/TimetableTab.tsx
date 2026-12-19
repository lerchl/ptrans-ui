import { useCallback, useEffect, useState } from "react";
import type { FetchAndHandleFunction } from "../App";
import type { DioDto } from "../model";

const BASE_URL_DATA = import.meta.env.VITE_BASE_URL_DATA;

interface ITimetableTabProps {
    fetchAndHandle: FetchAndHandleFunction
};

export const TimetableTab = ({ fetchAndHandle }: ITimetableTabProps) => {

    const [dios, setDios] = useState<DioDto[]>([]);
    const [newDio, setNewDio] = useState<Partial<DioDto>>({});

    const getDios = useCallback(() =>
        fetchAndHandle<DioDto[]>({ fetchF: () => fetch(`${BASE_URL_DATA}/dio`), handleF: json => setDios(json!) }), [fetchAndHandle]);

    useEffect(() => {
        getDios();
    }, [getDios]);

    const deleteDio = (id: string) => fetchAndHandle<void>({
        fetchF: () => fetch(`${BASE_URL_DATA}/dio/${id}`, {
            method: "DELETE"
        }),
        handleF: () => getDios()
    });

    const postDio = () => fetchAndHandle<DioDto>({
        fetchF: () => fetch(`${BASE_URL_DATA}/dio`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ ...newDio })
        }),
        handleF: () => { setNewDio({}); getDios(); }
    });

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
                    </tbody>
                </table>
            </div>

            {/* Add new DIO form */}
            <div className="border border-black bg-[#c0c0c0] p-2 space-y-2">
                <p className="text-sm font-bold">Add new DIO (departures of interest)</p>

                {/* First row: Provider + Station */}
                <div className="grid grid-cols-2 gap-2">
                    <select
                        value={newDio.provider || ""}
                        onChange={e => setNewDio(prev => ({ ...prev, provider: e.target.value }))}
                        className="win98-input"
                    >
                        <option value="" disabled>Select provider</option>
                        <option value="Wiener Linien">Wiener Linien</option>
                        <option value="OEBB">ÖBB</option>
                    </select>

                    <input
                        placeholder="Station"
                        value={newDio.station || ""}
                        onChange={e => setNewDio(prev => ({ ...prev, station: e.target.value }))}
                        className="win98-input"
                    />
                </div>

                {/* Second row: Line + Direction */}
                <div className="grid grid-cols-2 gap-2">
                    <input
                        placeholder="Line"
                        value={newDio.line || ""}
                        onChange={e => setNewDio(prev => ({ ...prev, line: e.target.value }))}
                        className="win98-input"
                    />
                    <input
                        placeholder="Direction"
                        value={newDio.direction || ""}
                        onChange={e => setNewDio(prev => ({ ...prev, direction: e.target.value }))}
                        className="win98-input"
                    />
                </div>

                <button onClick={postDio} className="win98-btn mt-2">
                    Add DIO
                </button>
            </div>
        </div>
    );
}
