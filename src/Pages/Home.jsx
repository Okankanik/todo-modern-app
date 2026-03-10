import React, { useState, useEffect } from "react";
import UrunForm from "../Components/TodoForm";
import UrunList from "../Components/TodoList";

const HomePage = () => {
  const [urunler, setUrunler] = useState([]);
  const [duzenlenenUrun, setDuzenlenenUrun] = useState(null);

  const urunGuncelle = (guncelUrun) => {
    const yeniListe = urunler.map((urun) =>
      urun.id === guncelUrun.id ? guncelUrun : urun,
    );
    setUrunler(yeniListe);
    setDuzenlenenUrun(null);
  };

  const urunDuzenle = (urun) => {
    setDuzenlenenUrun(urun);
  };

  useEffect(() => {
    const kaydedilenUrunler = JSON.parse(localStorage.getItem("urunler")) || [];
    setUrunler(kaydedilenUrunler);
  }, []);

  const urunEkle = (yeniUrun) => {
    const guncelUrunler = [...urunler, yeniUrun];
    setUrunler(guncelUrunler);
    localStorage.setItem("urunler", JSON.stringify(guncelUrunler));
  };

  const urunSil = (id) => {
    const guncelUrunler = urunler.filter((urun) => urun.id !== id);
    setUrunler(guncelUrunler);
    localStorage.setItem("urunler", JSON.stringify(guncelUrunler));
  };

  return (
    <div>
      <header
        className="fixed-top text-center text-white py-3"
        style={{
          background: "linear-gradient(to right, #8e2de2, #4a00e0)",
          zIndex: 1030,
        }}
      >
        <h1>E-commerce</h1>
      </header>

      <div className="mt-5 pt-5">
        <UrunForm
          urunEkle={urunEkle}
          urunGuncelle={urunGuncelle}
          duzenlenenUrun={duzenlenenUrun}
        />
      </div>
      <div className="mt-2 pt-2">
        <UrunList
          urunler={urunler}
          urunSil={urunSil}
          urunDuzenle={urunDuzenle}
        />
      </div>
    </div>
  );
};

export default HomePage;
