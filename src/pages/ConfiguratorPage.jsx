import React, { useEffect, useState } from "react";
import Scene from "../components/Scene";
import UI from "../components/UI";
import { getMaterialsByCategories } from "../config/getterMappedDatafunctions";

export default function ConfiguratorPage() {
  const [showMeasurements, setShowMeasurements] = useState(false);
  const [activeMaterial, setActiveMaterial] = useState(null);
  const [categorySelectedMaterial, setCategorySelectedMaterial] = useState({});
  const [clickedMeshCategory, setClickedMeshCategory] = useState("")

  useEffect(() => {
    const swatches = getMaterialsByCategories();
    {
      swatches.map((categoryObj, i) => {
        const category = Object.keys(categoryObj)[0];
        const items = categoryObj[category];
        setCategorySelectedMaterial((prevDetail) => ({
          ...prevDetail,
          [category]: { materialId: items[0].id, materialName: items[0].materialName }
        }))
      }
      )
    }
  }, [])

  useEffect(() => {
    if (!clickedMeshCategory) return;

    // If this category already has a stored material → use it
    if (categorySelectedMaterial[clickedMeshCategory] !== undefined) {
      setActiveMaterial(
        categorySelectedMaterial[clickedMeshCategory]
      );
      return;
    }
  }, [clickedMeshCategory])



  return (
    <div className="h-screen bg-blue-100 p-4">
      <div className="relative h-full rounded-4xl overflow-hidden shadow-xl">
        <Scene
          showMeasurements={showMeasurements}
          setShowMeasurements={setShowMeasurements}
          categorySelectedMaterial={categorySelectedMaterial}
          activeMaterial={activeMaterial}
          setActiveMaterial={setActiveMaterial}
          setCategorySelectedMaterial={setCategorySelectedMaterial}
          clickedMeshCategory={clickedMeshCategory}
          setClickedMeshCategory={setClickedMeshCategory}
        />
        <UI
          showMeasurements={showMeasurements}
          setShowMeasurements={setShowMeasurements}
          activeMaterial={activeMaterial}
          setActiveMaterial={setActiveMaterial}
          setCategorySelectedMaterial={setCategorySelectedMaterial}
          clickedMeshCategory={clickedMeshCategory}
          setClickedMeshCategory={setClickedMeshCategory}
          categorySelectedMaterial={categorySelectedMaterial}
        />
      </div>
    </div>
  );
}