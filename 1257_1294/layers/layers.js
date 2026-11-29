var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_OpenTopoMap_1 = new ol.layer.Tile({
            'title': 'Open Topo Map',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_Gmaps_2 = new ol.layer.Tile({
            'title': 'Gmaps',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var lyr_AmtlicheBasiskartegrau_3 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/karten?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "abkg",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Amtliche Basiskarte (grau)',
                            popuplayertitle: 'Amtliche Basiskarte (grau)',
                            type: 'base',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_AmtlicheBasiskartegrau_3, 0]);
var lyr_WuppertalerOrthofoto2024_4 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/karten?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "R102:luftbild2024",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Wuppertaler Orthofoto 2024',
                            popuplayertitle: 'Wuppertaler Orthofoto 2024',
                            type: 'base',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_WuppertalerOrthofoto2024_4, 0]);
var lyr_Reliefschummerung_5 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/karten?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "hillshade",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Reliefschummerung',
                            popuplayertitle: 'Reliefschummerung',
                            type: '',
                            opacity: 0.494000,
                            
                            
                          });
              wms_layers.push([lyr_Reliefschummerung_5, 0]);
var format_WuppertalStadtgebiet_6 = new ol.format.GeoJSON();
var features_WuppertalStadtgebiet_6 = format_WuppertalStadtgebiet_6.readFeatures(json_WuppertalStadtgebiet_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WuppertalStadtgebiet_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WuppertalStadtgebiet_6.addFeatures(features_WuppertalStadtgebiet_6);
var lyr_WuppertalStadtgebiet_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WuppertalStadtgebiet_6, 
                style: style_WuppertalStadtgebiet_6,
                popuplayertitle: 'Wuppertal - Stadtgebiet',
                interactive: false,
                title: '<img src="styles/legend/WuppertalStadtgebiet_6.png" /> Wuppertal - Stadtgebiet'
            });
var format_DornerWeg_7 = new ol.format.GeoJSON();
var features_DornerWeg_7 = format_DornerWeg_7.readFeatures(json_DornerWeg_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DornerWeg_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DornerWeg_7.addFeatures(features_DornerWeg_7);
var lyr_DornerWeg_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DornerWeg_7, 
                style: style_DornerWeg_7,
                popuplayertitle: 'Dorner Weg',
                interactive: true,
                title: '<img src="styles/legend/DornerWeg_7.png" /> Dorner Weg'
            });
var format_LichtscheidSd_8 = new ol.format.GeoJSON();
var features_LichtscheidSd_8 = format_LichtscheidSd_8.readFeatures(json_LichtscheidSd_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LichtscheidSd_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LichtscheidSd_8.addFeatures(features_LichtscheidSd_8);
var lyr_LichtscheidSd_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LichtscheidSd_8, 
                style: style_LichtscheidSd_8,
                popuplayertitle: 'Lichtscheid Süd',
                interactive: true,
                title: '<img src="styles/legend/LichtscheidSd_8.png" /> Lichtscheid Süd'
            });
var format_SchllerWest_9 = new ol.format.GeoJSON();
var features_SchllerWest_9 = format_SchllerWest_9.readFeatures(json_SchllerWest_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SchllerWest_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SchllerWest_9.addFeatures(features_SchllerWest_9);
var lyr_SchllerWest_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SchllerWest_9, 
                style: style_SchllerWest_9,
                popuplayertitle: 'Schöller West',
                interactive: true,
                title: '<img src="styles/legend/SchllerWest_9.png" /> Schöller West'
            });
var format_Schmiedestrae_10 = new ol.format.GeoJSON();
var features_Schmiedestrae_10 = format_Schmiedestrae_10.readFeatures(json_Schmiedestrae_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Schmiedestrae_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Schmiedestrae_10.addFeatures(features_Schmiedestrae_10);
var lyr_Schmiedestrae_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Schmiedestrae_10, 
                style: style_Schmiedestrae_10,
                popuplayertitle: 'Schmiedestraße',
                interactive: true,
                title: '<img src="styles/legend/Schmiedestrae_10.png" /> Schmiedestraße'
            });
var lyr_1292BUGA1Tesche_11 = new ol.layer.Image({
        opacity: 1,
        
    title: '1292 - BUGA 1 - Tesche<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/1292BUGA1Tesche_11.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [786819.191000, 6663435.851200, 789379.068000, 6665332.627500]
        })
    });
var lyr_1212BUGA5Lokschuppenareal_12 = new ol.layer.Image({
        opacity: 1,
        
    title: '1212 - BUGA 5 - Lokschuppenareal<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/1212BUGA5Lokschuppenareal_12.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [787194.480993, 6662884.375282, 788287.320099, 6663683.554090]
        })
    });
var lyr_Geltungsbereich_13 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Geltungsbereich<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Geltungsbereich_13.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [791930.331800, 6663975.841900, 793493.669800, 6666317.858600]
        })
    });
var lyr_Planteil3_14 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Planteil 3<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Planteil3_14.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [791975.096700, 6663919.015000, 795265.694500, 6666383.844900]
        })
    });
var lyr_Planteil2_15 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Planteil 2<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Planteil2_15.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [791958.536300, 6664097.974300, 793604.456100, 6665330.387200]
        })
    });
var lyr_Planteil1_16 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Planteil 1<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Planteil1_16.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [792044.113500, 6665042.813300, 793689.867800, 6666275.725900]
        })
    });
var lyr_Buswendeschleife3unten_17 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Buswendeschleife 3 unten<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Buswendeschleife3unten_17.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [792310.744600, 6664770.629700, 792465.728600, 6664881.197600]
        })
    });
var lyr_Buswendeschleife2oben_18 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Buswendeschleife 2 oben<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Buswendeschleife2oben_18.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [792599.355900, 6664324.450100, 792772.079700, 6664471.796500]
        })
    });
var lyr_Buswendeschleife1_19 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Buswendeschleife 1<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Buswendeschleife1_19.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [792101.800900, 6664034.256800, 793342.489900, 6664923.154200]
        })
    });
var format_WeitereFlchen_20 = new ol.format.GeoJSON();
var features_WeitereFlchen_20 = format_WeitereFlchen_20.readFeatures(json_WeitereFlchen_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WeitereFlchen_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WeitereFlchen_20.addFeatures(features_WeitereFlchen_20);
var lyr_WeitereFlchen_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WeitereFlchen_20, 
                style: style_WeitereFlchen_20,
                popuplayertitle: 'Weitere Flächen',
                interactive: true,
    title: 'Weitere Flächen<br />\
    <img src="styles/legend/WeitereFlchen_20_0.png" /> Buswendeschleife oben<br />\
    <img src="styles/legend/WeitereFlchen_20_1.png" /> Buswendeschleife unten<br />\
    <img src="styles/legend/WeitereFlchen_20_2.png" /> Eingangsbereich<br />\
    <img src="styles/legend/WeitereFlchen_20_3.png" /> Stützmauer<br />\
    <img src="styles/legend/WeitereFlchen_20_4.png" /> Sondergebiet Hängebrücke<br />\
    <img src="styles/legend/WeitereFlchen_20_5.png" /> Baufenster<br />' });
var lyr_TeilaufhebungLSG_21 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Teilaufhebung LSG<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/TeilaufhebungLSG_21.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [792202.769300, 6665503.875500, 793241.230700, 6666266.755300]
        })
    });
var format_HerausnahmeLSGLSV1975_22 = new ol.format.GeoJSON();
var features_HerausnahmeLSGLSV1975_22 = format_HerausnahmeLSGLSV1975_22.readFeatures(json_HerausnahmeLSGLSV1975_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HerausnahmeLSGLSV1975_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HerausnahmeLSGLSV1975_22.addFeatures(features_HerausnahmeLSGLSV1975_22);
var lyr_HerausnahmeLSGLSV1975_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HerausnahmeLSGLSV1975_22, 
                style: style_HerausnahmeLSGLSV1975_22,
                popuplayertitle: 'Herausnahme LSG (LSV 1975)',
                interactive: true,
    title: 'Herausnahme LSG (LSV 1975)<br />\
    <img src="styles/legend/HerausnahmeLSGLSV1975_22_0.png" /> Fahrradstellplätze<br />\
    <img src="styles/legend/HerausnahmeLSGLSV1975_22_1.png" /> Teilaufhebung des Landschaftsschutzes<br />\
    <img src="styles/legend/HerausnahmeLSGLSV1975_22_2.png" /> Toiletten<br />' });
var lyr_SBStrfallschutz_23 = new ol.layer.Image({
        opacity: 1,
        
    title: 'SB-Störfallschutz<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/SBStrfallschutz_23.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [788501.783500, 6662597.845000, 794639.013700, 6666920.507100]
        })
    });
var lyr_SBSttzen_24 = new ol.layer.Image({
        opacity: 1,
        
    title: 'SB-Stützen<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/SBSttzen_24.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [790950.993800, 6663303.284300, 791944.195900, 6664003.518300]
        })
    });
var lyr_SBDenkmalbereichssatzung_25 = new ol.layer.Image({
        opacity: 1,
        
    title: 'SB-Denkmalbereichssatzung<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/SBDenkmalbereichssatzung_25.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [790301.456400, 6662815.926900, 792302.763100, 6664801.675100]
        })
    });
var lyr_SBVariantenprfung_26 = new ol.layer.Image({
        opacity: 1,
        
    title: 'SB-Variantenprüfung<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/SBVariantenprfung_26.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [790688.722000, 6663372.307600, 792674.782400, 6664192.112000]
        })
    });
var lyr_Geltungsbereich_27 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Geltungsbereich<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Geltungsbereich_27.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [790860.832300, 6663083.347500, 792732.654200, 6664261.032900]
        })
    });
var lyr_SBLageplan_28 = new ol.layer.Image({
        opacity: 1,
        
    title: 'SB-Lageplan<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/SBLageplan_28.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [790890.895200, 6663037.499800, 792748.625600, 6664428.472300]
        })
    });
var lyr_Entwsserungsflchen_29 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/infra?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "sflaechen",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Entwässerungsflächen',
                            popuplayertitle: 'Entwässerungsflächen',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Entwsserungsflchen_29, 0]);
var lyr_Haltungen_30 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/infra?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "haltungen",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Haltungen',
                            popuplayertitle: 'Haltungen',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Haltungen_30, 0]);
var lyr_Schchte_31 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/infra?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "schaechte",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Schächte',
                            popuplayertitle: 'Schächte',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Schchte_31, 0]);
var lyr_Geltungsbereich_32 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Geltungsbereich<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Geltungsbereich_32.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [790849.497900, 6663074.831600, 792751.115300, 6664471.222300]
        })
    });
var format_Sondergebiete_33 = new ol.format.GeoJSON();
var features_Sondergebiete_33 = format_Sondergebiete_33.readFeatures(json_Sondergebiete_33, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sondergebiete_33 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sondergebiete_33.addFeatures(features_Sondergebiete_33);
var lyr_Sondergebiete_33 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sondergebiete_33, 
                style: style_Sondergebiete_33,
                popuplayertitle: 'Sondergebiete',
                interactive: true,
    title: 'Sondergebiete<br />\
    <img src="styles/legend/Sondergebiete_33_0.png" /> Baufenster<br />\
    <img src="styles/legend/Sondergebiete_33_1.png" /> Sondergebiete<br />' });
var lyr_FaunaNachweise_34 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Fauna - Nachweise<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FaunaNachweise_34.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [791034.377900, 6663347.342500, 792717.172100, 6664563.507400]
        })
    });
var lyr_FledertiereKnigshhe_35 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Fledertiere - Königshöhe<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/FledertiereKnigshhe_35.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [791350.017400, 6663950.738600, 793033.038200, 6665169.178900]
        })
    });
var lyr_Fledertiere_36 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Fledertiere<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Fledertiere_36.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [791042.627000, 6663393.558800, 792724.502600, 6664610.022300]
        })
    });
var lyr_HhlenbumeHorstbume_37 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Höhlenbäume - Horstbäume<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/HhlenbumeHorstbume_37.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [791052.102900, 6663402.430500, 792711.274000, 6664573.532000]
        })
    });
var lyr_LuftleitbahnenHitzeGutachten2019_38 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Frischluftschneisen",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Luftleitbahnen (Hitze-Gutachten 2019)',
                            popuplayertitle: 'Luftleitbahnen (Hitze-Gutachten 2019)',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_LuftleitbahnenHitzeGutachten2019_38, 0]);
var lyr_KlimarelevanteFreiflchenHitzeGutachten2019_39 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Freiflaechen",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Klimarelevante Freiflächen (Hitze-Gutachten 2019)',
                            popuplayertitle: 'Klimarelevante Freiflächen (Hitze-Gutachten 2019)',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_KlimarelevanteFreiflchenHitzeGutachten2019_39, 0]);
var lyr_HitzeinselnSzenario2050Gutachten2019_40 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Hitze-2050",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Hitzeinseln Szenario 2050 (Gutachten 2019)',
                            popuplayertitle: 'Hitzeinseln Szenario 2050 (Gutachten 2019)',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_HitzeinselnSzenario2050Gutachten2019_40, 0]);
var lyr_HitzeinselnIstZustandGutachten2019_41 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Hitze-Ist",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Hitzeinseln Ist-Zustand (Gutachten 2019)',
                            popuplayertitle: 'Hitzeinseln Ist-Zustand (Gutachten 2019)',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_HitzeinselnIstZustandGutachten2019_41, 0]);
var lyr_HitzeinselnstarkIstZustandGutachten2019_42 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Hitze-Stark-Ist",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Hitzeinseln (stark) Ist-Zustand (Gutachten 2019)',
                            popuplayertitle: 'Hitzeinseln (stark) Ist-Zustand (Gutachten 2019)',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_HitzeinselnstarkIstZustandGutachten2019_42, 0]);
var lyr_Klimafunktionskarte_43 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Klimafunktion",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Klimafunktionskarte',
                            popuplayertitle: 'Klimafunktionskarte',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_Klimafunktionskarte_43, 0]);
var lyr_PlanhinweiskarteKlimaXklimatischlufthygienischerSchutzbereich_44 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Planhinweise",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Planhinweiskarte Klima (X=klimatisch, lufthygienischer Schutzbereich)',
                            popuplayertitle: 'Planhinweiskarte Klima (X=klimatisch, lufthygienischer Schutzbereich)',
                            type: '',
                            opacity: 0.300000,
                            
                            
                          });
              wms_layers.push([lyr_PlanhinweiskarteKlimaXklimatischlufthygienischerSchutzbereich_44, 0]);
var lyr_LandschaftsplneFestsetzungstexte_45 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "lplan_festsetzung",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Landschaftspläne Festsetzungstexte',
                            popuplayertitle: 'Landschaftspläne Festsetzungstexte',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_LandschaftsplneFestsetzungstexte_45, 0]);
var lyr_LandschaftsplanWestFestsetzungskarte_46 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "lpwest_festsetzung",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Landschaftsplan West Festsetzungskarte',
                            popuplayertitle: 'Landschaftsplan West Festsetzungskarte',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_LandschaftsplanWestFestsetzungskarte_46, 0]);
var lyr_LandschaftsplanWestEntwicklungskarte_47 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "lpwest_entwicklung",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Landschaftsplan West Entwicklungskarte',
                            popuplayertitle: 'Landschaftsplan West Entwicklungskarte',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_LandschaftsplanWestEntwicklungskarte_47, 0]);
var lyr_LandschaftsplanOstFestsetzungskarte_48 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "lpost_festsetzung",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Landschaftsplan Ost Festsetzungskarte',
                            popuplayertitle: 'Landschaftsplan Ost Festsetzungskarte',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_LandschaftsplanOstFestsetzungskarte_48, 0]);
var lyr_LandschaftsplanOstEntwicklungskarte_49 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "lpost_entwicklung",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Landschaftsplan Ost Entwicklungskarte',
                            popuplayertitle: 'Landschaftsplan Ost Entwicklungskarte',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_LandschaftsplanOstEntwicklungskarte_49, 0]);
var lyr_LandschaftsplanNordFestsetzungskarte_50 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "lpnord_festsetzung",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Landschaftsplan Nord Festsetzungskarte',
                            popuplayertitle: 'Landschaftsplan Nord Festsetzungskarte',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_LandschaftsplanNordFestsetzungskarte_50, 0]);
var lyr_LandschaftsplanNordEntwicklungskarte_51 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "lpnord_entwicklung",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Landschaftsplan Nord Entwicklungskarte',
                            popuplayertitle: 'Landschaftsplan Nord Entwicklungskarte',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_LandschaftsplanNordEntwicklungskarte_51, 0]);
var lyr_LandschaftsplanGelpeFestsetzungskarte_52 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "lpgelpe_festsetzung",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Landschaftsplan Gelpe Festsetzungskarte',
                            popuplayertitle: 'Landschaftsplan Gelpe Festsetzungskarte',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_LandschaftsplanGelpeFestsetzungskarte_52, 0]);
var lyr_LandschaftsplanGelpeEntwicklungskarte_53 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "lpgelpe_entwicklung",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Landschaftsplan Gelpe Entwicklungskarte',
                            popuplayertitle: 'Landschaftsplan Gelpe Entwicklungskarte',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_LandschaftsplanGelpeEntwicklungskarte_53, 0]);
var lyr_LandschaftsundNaturschutz_54 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "landschaft_lundsschutz",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Landschafts- und Naturschutz',
                            popuplayertitle: 'Landschafts- und Naturschutz',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_LandschaftsundNaturschutz_54, 0]);
var lyr_BdenalsLebensraumjebraundestobedeutsam_55 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "bodenfunktion_naturhaushalt",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Böden als Lebensraum (je braun, desto bedeutsam)',
                            popuplayertitle: 'Böden als Lebensraum (je braun, desto bedeutsam)',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_BdenalsLebensraumjebraundestobedeutsam_55, 0]);
var lyr_BdenfrdasKlimajerotdestoBedeutung_56 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "bodenfunktion_klima",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Böden für das Klima (je rot, desto Bedeutung)',
                            popuplayertitle: 'Böden für das Klima (je rot, desto Bedeutung)',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_BdenfrdasKlimajerotdestoBedeutung_56, 0]);
var lyr_BdenundWasserhaushaltblauhochgelbgering_57 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "bodenfunktion_wasserhaushalt",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Böden und Wasserhaushalt (blau=hoch, gelb=gering)',
                            popuplayertitle: 'Böden und Wasserhaushalt (blau=hoch, gelb=gering)',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_BdenundWasserhaushaltblauhochgelbgering_57, 0]);
var lyr_GesamtbewertungderBodenfunktionenmittlerehohesehrhoheBedeutung_58 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "bodenfunktion_ges",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Gesamtbewertung der Bodenfunktionen (mittlere, hohe, sehr hohe Bedeutung)',
                            popuplayertitle: 'Gesamtbewertung der Bodenfunktionen (mittlere, hohe, sehr hohe Bedeutung)',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_GesamtbewertungderBodenfunktionenmittlerehohesehrhoheBedeutung_58, 0]);
var lyr_EinzelbaumKronenumringe2025twin4tree_59 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "einzelbaum_umringe_2025",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Einzelbaum Kronenumringe 2025 (twin4tree)',
                            popuplayertitle: 'Einzelbaum Kronenumringe 2025 (twin4tree)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_EinzelbaumKronenumringe2025twin4tree_59, 0]);
var lyr_EinzelbaumKronenumringetwin4tree_60 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "einzelbaum_umringe",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Einzelbaum Kronenumringe (twin4tree)',
                            popuplayertitle: 'Einzelbaum Kronenumringe (twin4tree)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_EinzelbaumKronenumringetwin4tree_60, 0]);
var lyr_EinzelbaumStammpositionen2025twin4tree_61 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "einzelbaum_stamm_2025",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Einzelbaum Stammpositionen 2025 (twin4tree)',
                            popuplayertitle: 'Einzelbaum Stammpositionen 2025 (twin4tree)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_EinzelbaumStammpositionen2025twin4tree_61, 0]);
var lyr_EinzelbaumStammpositionentwin4tree_62 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "einzelbaum_stamm",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Einzelbaum Stammpositionen (twin4tree)',
                            popuplayertitle: 'Einzelbaum Stammpositionen (twin4tree)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_EinzelbaumStammpositionentwin4tree_62, 0]);
var lyr_EinzelbaumBaumartentwin4tree_63 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "einzelbaum_baumarten",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Einzelbaum Baumarten (twin4tree)',
                            popuplayertitle: 'Einzelbaum Baumarten (twin4tree)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_EinzelbaumBaumartentwin4tree_63, 0]);
var lyr_BaumdateistdtischeEinzelbume_64 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "baeume",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Baumdatei (städtische Einzelbäume)',
                            popuplayertitle: 'Baumdatei (städtische Einzelbäume)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_BaumdateistdtischeEinzelbume_64, 0]);
var lyr_Naturdenkmler_65 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "naturdenkmale",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Naturdenkmäler',
                            popuplayertitle: 'Naturdenkmäler',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Naturdenkmler_65, 0]);
var lyr_FNPnderungsverfahrenrechtsverbindlich_66 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Fnpaenderungsverfahren-r",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'FNP-Änderungsverfahren (rechtsverbindlich)',
                            popuplayertitle: 'FNP-Änderungsverfahren (rechtsverbindlich)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_FNPnderungsverfahrenrechtsverbindlich_66, 0]);
var lyr_FNPnderungsverfahrenimVerfahren_67 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Fnpaenderungsverfahren-n",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'FNP-Änderungsverfahren (im Verfahren)',
                            popuplayertitle: 'FNP-Änderungsverfahren (im Verfahren)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_FNPnderungsverfahrenimVerfahren_67, 0]);
var lyr_FNPnderungsverfahrenalle_68 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Fnpaenderungsverfahren",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'FNP-Änderungsverfahren (alle)',
                            popuplayertitle: 'FNP-Änderungsverfahren (alle)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_FNPnderungsverfahrenalle_68, 0]);
var lyr_FNPArbeitskarteaktualisiertXplan_69 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "r102_fnp_haupt_fl",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'FNP-Arbeitskarte (aktualisiert) Xplan',
                            popuplayertitle: 'FNP-Arbeitskarte (aktualisiert) Xplan',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_FNPArbeitskarteaktualisiertXplan_69, 0]);
var lyr_FNPnichtgenehmigteFlchennachrichtlbernahmen_70 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "r102_fnp_ngF",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'FNP nicht genehmigte Flächen (nachrichtl. Übernahmen)',
                            popuplayertitle: 'FNP nicht genehmigte Flächen (nachrichtl. Übernahmen)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_FNPnichtgenehmigteFlchennachrichtlbernahmen_70, 0]);
var lyr_FNP2005Rechtsplan_71 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "r102_fnp_clip",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'FNP 2005 Rechtsplan',
                            popuplayertitle: 'FNP 2005 Rechtsplan',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_FNP2005Rechtsplan_71, 0]);
var lyr_FNP2005_72 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "r102_fnp",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'FNP 2005 ',
                            popuplayertitle: 'FNP 2005 ',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_FNP2005_72, 0]);
var lyr_BPlanVerfahrenrechtsverbindlich_73 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "bverfahren-r",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'B-Plan-Verfahren (rechtsverbindlich)',
                            popuplayertitle: 'B-Plan-Verfahren (rechtsverbindlich)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_BPlanVerfahrenrechtsverbindlich_73, 0]);
var lyr_BPlanVerfahrenimVerfahren_74 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "bverfahren-n",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'B-Plan-Verfahren (im Verfahren)',
                            popuplayertitle: 'B-Plan-Verfahren (im Verfahren)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_BPlanVerfahrenimVerfahren_74, 0]);
var lyr_Talachse_75 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "talachse",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Talachse',
                            popuplayertitle: 'Talachse',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Talachse_75, 0]);
var lyr_FlchenanGrnanlagen_76 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "gruen",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Flächen an Grünanlagen',
                            popuplayertitle: 'Flächen an Grünanlagen',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_FlchenanGrnanlagen_76, 0]);
var lyr_BedeutsameTeilrume_77 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "teilraeume",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Bedeutsame Teilräume',
                            popuplayertitle: 'Bedeutsame Teilräume',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_BedeutsameTeilrume_77, 0]);
var lyr_Denkmalbereichssatzungenrechtsverbindlich_78 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/planung?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "denkmalbr",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Denkmalbereichssatzungen (rechtsverbindlich)',
                            popuplayertitle: 'Denkmalbereichssatzungen (rechtsverbindlich)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Denkmalbereichssatzungenrechtsverbindlich_78, 0]);
var lyr_Kleingrten_79 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?VERSION%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "kga",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Kleingärten',
                            popuplayertitle: 'Kleingärten',
                            type: '',
                            opacity: 0.400000,
                            
                            
                          });
              wms_layers.push([lyr_Kleingrten_79, 0]);
var lyr_Gewerbelrm2022DayEveningNight_80 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?VERSION%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "laerm2022:IND_RAST_DEN",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Gewerbelärm 2022 (Day, Evening, Night)',
                            popuplayertitle: 'Gewerbelärm 2022 (Day, Evening, Night)',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_Gewerbelrm2022DayEveningNight_80, 0]);
var lyr_Gewerbelrm2022Night_81 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?VERSION%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "laerm2022:IND_RAST_NGT",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Gewerbelärm 2022 (Night)',
                            popuplayertitle: 'Gewerbelärm 2022 (Night)',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_Gewerbelrm2022Night_81, 0]);
var lyr_VerkehrslrmBahn2022DayEveningNight_82 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?VERSION%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "laerm:LDEN_BAHN_4",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Verkehrslärm Bahn 2022 (Day, Evening, Night)',
                            popuplayertitle: 'Verkehrslärm Bahn 2022 (Day, Evening, Night)',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_VerkehrslrmBahn2022DayEveningNight_82, 0]);
var lyr_VerkehrslrmBahn2022Night_83 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?VERSION%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "laerm:LNIGHT_BAHN_4",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Verkehrslärm Bahn 2022 (Night)',
                            popuplayertitle: 'Verkehrslärm Bahn 2022 (Night)',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_VerkehrslrmBahn2022Night_83, 0]);
var lyr_VerkehrslrmSchwebebahn2022DayEveningNight_84 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?VERSION%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "laerm2022:SCS_RAST_DEN",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Verkehrslärm Schwebebahn 2022 (Day, Evening, Night)',
                            popuplayertitle: 'Verkehrslärm Schwebebahn 2022 (Day, Evening, Night)',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_VerkehrslrmSchwebebahn2022DayEveningNight_84, 0]);
var lyr_VerkehrslrmSchwebebahnStrae2022Night_85 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?VERSION%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "laerm2022:SCS_RAST_NGT",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Verkehrslärm Schwebebahn Straße 2022 (Night)',
                            popuplayertitle: 'Verkehrslärm Schwebebahn Straße 2022 (Night)',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_VerkehrslrmSchwebebahnStrae2022Night_85, 0]);
var lyr_VerkehrslrmStrae2022DayEveningNight_86 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?VERSION%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "laerm2022:STR_RAST_DEN",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Verkehrslärm Straße 2022 (Day, Evening, Night)',
                            popuplayertitle: 'Verkehrslärm Straße 2022 (Day, Evening, Night)',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_VerkehrslrmStrae2022DayEveningNight_86, 0]);
var lyr_VerkehrslrmStrae2022Night_87 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?VERSION%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "laerm2022:STR_RAST_NGT",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Verkehrslärm Straße 2022 (Night)',
                            popuplayertitle: 'Verkehrslärm Straße 2022 (Night)',
                            type: '',
                            opacity: 0.600000,
                            
                            
                          });
              wms_layers.push([lyr_VerkehrslrmStrae2022Night_87, 0]);
var lyr_Landschaftsschutzgebiete_88 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://www.wms.nrw.de/umwelt/linfos",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Landschaftsschutzgebiet",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Landschaftsschutzgebiete',
                            popuplayertitle: 'Landschaftsschutzgebiete',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Landschaftsschutzgebiete_88, 0]);
var lyr_FFHGebiete_89 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://www.wms.nrw.de/umwelt/linfos",
                              attributions: ' ',
                              params: {
                                "LAYERS": "FFH-Gebiete",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'FFH-Gebiete',
                            popuplayertitle: 'FFH-Gebiete',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_FFHGebiete_89, 0]);
var lyr_Naturschutzgebiete_90 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://www.wms.nrw.de/umwelt/linfos",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Naturschutzgebiete",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Naturschutzgebiete',
                            popuplayertitle: 'Naturschutzgebiete',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Naturschutzgebiete_90, 0]);
var lyr_BiotopkatasterFlche_91 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://www.wms.nrw.de/umwelt/linfos",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Biotopkataster_Flaeche",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Biotopkataster (Fläche)',
                            popuplayertitle: 'Biotopkataster (Fläche)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_BiotopkatasterFlche_91, 0]);
var lyr_BiotoptypenFlche_92 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://www.wms.nrw.de/umwelt/linfos",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Biotoptypen_Flaeche",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Biotoptypen (Fläche)',
                            popuplayertitle: 'Biotoptypen (Fläche)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_BiotoptypenFlche_92, 0]);
var format_Biotopverbundflaechen_93 = new ol.format.GeoJSON();
var features_Biotopverbundflaechen_93 = format_Biotopverbundflaechen_93.readFeatures(json_Biotopverbundflaechen_93, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Biotopverbundflaechen_93 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Biotopverbundflaechen_93.addFeatures(features_Biotopverbundflaechen_93);
var lyr_Biotopverbundflaechen_93 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Biotopverbundflaechen_93, 
                style: style_Biotopverbundflaechen_93,
                popuplayertitle: 'Biotopverbundflaechen',
                interactive: true,
    title: 'Biotopverbundflaechen<br />\
    <img src="styles/legend/Biotopverbundflaechen_93_0.png" /> besondere Bedeutung<br />\
    <img src="styles/legend/Biotopverbundflaechen_93_1.png" /> herausragende Bedeutung<br />' });
var lyr_VerordnungersetzendeVertragsflche_94 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://www.wms.nrw.de/umwelt/linfos",
                              attributions: ' ',
                              params: {
                                "LAYERS": "SCH_V",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Verordnung ersetzende Vertragsfläche',
                            popuplayertitle: 'Verordnung ersetzende Vertragsfläche',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_VerordnungersetzendeVertragsflche_94, 0]);
var lyr_BereichefrdenSchutzderNatur_95 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://www.wms.nrw.de/umwelt/linfos",
                              attributions: ' ',
                              params: {
                                "LAYERS": "BSN",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Bereiche für den Schutz der Natur',
                            popuplayertitle: 'Bereiche für den Schutz der Natur',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_BereichefrdenSchutzderNatur_95, 0]);
var lyr_geschtzteBiotopeFlche_96 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://www.wms.nrw.de/umwelt/linfos",
                              attributions: ' ',
                              params: {
                                "LAYERS": "11",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'geschützte Biotope (Fläche)',
                            popuplayertitle: 'geschützte Biotope (Fläche)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_geschtzteBiotopeFlche_96, 0]);
var format_FlurstimEigentumderStadtWuppertal2024_09_02_97 = new ol.format.GeoJSON();
var features_FlurstimEigentumderStadtWuppertal2024_09_02_97 = format_FlurstimEigentumderStadtWuppertal2024_09_02_97.readFeatures(json_FlurstimEigentumderStadtWuppertal2024_09_02_97, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FlurstimEigentumderStadtWuppertal2024_09_02_97 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FlurstimEigentumderStadtWuppertal2024_09_02_97.addFeatures(features_FlurstimEigentumderStadtWuppertal2024_09_02_97);
var lyr_FlurstimEigentumderStadtWuppertal2024_09_02_97 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FlurstimEigentumderStadtWuppertal2024_09_02_97, 
                style: style_FlurstimEigentumderStadtWuppertal2024_09_02_97,
                popuplayertitle: 'Flurst. im Eigentum der Stadt Wuppertal (2024_09_02)',
                interactive: true,
                title: '<img src="styles/legend/FlurstimEigentumderStadtWuppertal2024_09_02_97.png" /> Flurst. im Eigentum der Stadt Wuppertal (2024_09_02)'
            });
var lyr_Kompensationsflchenbestehendverffentlicht_98 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://maps.wuppertal.de/umwelt?version%3D1.1.1",
                              attributions: ' ',
                              params: {
                                "LAYERS": "stadt:kompensationoe",
                                "TILED": "true",
                                "VERSION": "1.1.1"},
                            })),
                            title: 'Kompensationsflächen (bestehend, veröffentlicht)',
                            popuplayertitle: 'Kompensationsflächen (bestehend, veröffentlicht)',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Kompensationsflchenbestehendverffentlicht_98, 0]);
var format_KompensationBUGA1257_1294AlleFlurstuecke_99 = new ol.format.GeoJSON();
var features_KompensationBUGA1257_1294AlleFlurstuecke_99 = format_KompensationBUGA1257_1294AlleFlurstuecke_99.readFeatures(json_KompensationBUGA1257_1294AlleFlurstuecke_99, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KompensationBUGA1257_1294AlleFlurstuecke_99 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KompensationBUGA1257_1294AlleFlurstuecke_99.addFeatures(features_KompensationBUGA1257_1294AlleFlurstuecke_99);
var lyr_KompensationBUGA1257_1294AlleFlurstuecke_99 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KompensationBUGA1257_1294AlleFlurstuecke_99, 
                style: style_KompensationBUGA1257_1294AlleFlurstuecke_99,
                popuplayertitle: 'Kompensation BUGA - 1257_1294 - Alle Flurstuecke',
                interactive: true,
    title: 'Kompensation BUGA - 1257_1294 - Alle Flurstuecke<br />\
    <img src="styles/legend/KompensationBUGA1257_1294AlleFlurstuecke_99_0.png" /> Beyenburg<br />\
    <img src="styles/legend/KompensationBUGA1257_1294AlleFlurstuecke_99_1.png" /> Elberfeld<br />\
    <img src="styles/legend/KompensationBUGA1257_1294AlleFlurstuecke_99_2.png" /> Nächstebreck<br />\
    <img src="styles/legend/KompensationBUGA1257_1294AlleFlurstuecke_99_3.png" /> Vohwinkel<br />' });
var group_KompensationzurBUGA = new ol.layer.Group({
                                layers: [lyr_Kompensationsflchenbestehendverffentlicht_98,lyr_KompensationBUGA1257_1294AlleFlurstuecke_99,],
                                fold: 'open',
                                title: 'Kompensation zur BUGA'});
var group_StdtEigentum = new ol.layer.Group({
                                layers: [lyr_FlurstimEigentumderStadtWuppertal2024_09_02_97,],
                                fold: 'open',
                                title: 'Städt. Eigentum'});
var group_Linfos = new ol.layer.Group({
                                layers: [lyr_Landschaftsschutzgebiete_88,lyr_FFHGebiete_89,lyr_Naturschutzgebiete_90,lyr_BiotopkatasterFlche_91,lyr_BiotoptypenFlche_92,lyr_Biotopverbundflaechen_93,lyr_VerordnungersetzendeVertragsflche_94,lyr_BereichefrdenSchutzderNatur_95,lyr_geschtzteBiotopeFlche_96,],
                                fold: 'close',
                                title: 'Linfos'});
var group_WMSWuppertalLrmDenkmalGrnanlagen = new ol.layer.Group({
                                layers: [lyr_Talachse_75,lyr_FlchenanGrnanlagen_76,lyr_BedeutsameTeilrume_77,lyr_Denkmalbereichssatzungenrechtsverbindlich_78,lyr_Kleingrten_79,lyr_Gewerbelrm2022DayEveningNight_80,lyr_Gewerbelrm2022Night_81,lyr_VerkehrslrmBahn2022DayEveningNight_82,lyr_VerkehrslrmBahn2022Night_83,lyr_VerkehrslrmSchwebebahn2022DayEveningNight_84,lyr_VerkehrslrmSchwebebahnStrae2022Night_85,lyr_VerkehrslrmStrae2022DayEveningNight_86,lyr_VerkehrslrmStrae2022Night_87,],
                                fold: 'close',
                                title: 'WMS Wuppertal - Lärm, Denkmal, Grünanlagen'});
var group_WMSWuppertalPlanung = new ol.layer.Group({
                                layers: [lyr_FNPnderungsverfahrenrechtsverbindlich_66,lyr_FNPnderungsverfahrenimVerfahren_67,lyr_FNPnderungsverfahrenalle_68,lyr_FNPArbeitskarteaktualisiertXplan_69,lyr_FNPnichtgenehmigteFlchennachrichtlbernahmen_70,lyr_FNP2005Rechtsplan_71,lyr_FNP2005_72,lyr_BPlanVerfahrenrechtsverbindlich_73,lyr_BPlanVerfahrenimVerfahren_74,],
                                fold: 'close',
                                title: 'WMS Wuppertal - Planung'});
var group_WMSWuppertalBumeBoden = new ol.layer.Group({
                                layers: [lyr_BdenalsLebensraumjebraundestobedeutsam_55,lyr_BdenfrdasKlimajerotdestoBedeutung_56,lyr_BdenundWasserhaushaltblauhochgelbgering_57,lyr_GesamtbewertungderBodenfunktionenmittlerehohesehrhoheBedeutung_58,lyr_EinzelbaumKronenumringe2025twin4tree_59,lyr_EinzelbaumKronenumringetwin4tree_60,lyr_EinzelbaumStammpositionen2025twin4tree_61,lyr_EinzelbaumStammpositionentwin4tree_62,lyr_EinzelbaumBaumartentwin4tree_63,lyr_BaumdateistdtischeEinzelbume_64,lyr_Naturdenkmler_65,],
                                fold: 'close',
                                title: 'WMS Wuppertal - Bäume & Boden'});
var group_WMSWuppertalLandschaftsplne = new ol.layer.Group({
                                layers: [lyr_LandschaftsplneFestsetzungstexte_45,lyr_LandschaftsplanWestFestsetzungskarte_46,lyr_LandschaftsplanWestEntwicklungskarte_47,lyr_LandschaftsplanOstFestsetzungskarte_48,lyr_LandschaftsplanOstEntwicklungskarte_49,lyr_LandschaftsplanNordFestsetzungskarte_50,lyr_LandschaftsplanNordEntwicklungskarte_51,lyr_LandschaftsplanGelpeFestsetzungskarte_52,lyr_LandschaftsplanGelpeEntwicklungskarte_53,lyr_LandschaftsundNaturschutz_54,],
                                fold: 'close',
                                title: 'WMS Wuppertal - Landschaftspläne'});
var group_WMSWuppertalKlima = new ol.layer.Group({
                                layers: [lyr_LuftleitbahnenHitzeGutachten2019_38,lyr_KlimarelevanteFreiflchenHitzeGutachten2019_39,lyr_HitzeinselnSzenario2050Gutachten2019_40,lyr_HitzeinselnIstZustandGutachten2019_41,lyr_HitzeinselnstarkIstZustandGutachten2019_42,lyr_Klimafunktionskarte_43,lyr_PlanhinweiskarteKlimaXklimatischlufthygienischerSchutzbereich_44,],
                                fold: 'close',
                                title: 'WMS Wuppertal - Klima'});
var group_BSMW2023kolErsteinsch = new ol.layer.Group({
                                layers: [lyr_FaunaNachweise_34,lyr_FledertiereKnigshhe_35,lyr_Fledertiere_36,lyr_HhlenbumeHorstbume_37,],
                                fold: 'close',
                                title: 'BSMW 2023 - Ökol. Ersteinsch.'});
var group_BPlan1257SeilbahnVerffBeschluss = new ol.layer.Group({
                                layers: [lyr_Geltungsbereich_32,lyr_Sondergebiete_33,],
                                fold: 'open',
                                title: 'BPlan 1257 - Seilbahn - Veröff. Beschluss'});
var group_BPlan1257SeilbahnAufstBeschluss = new ol.layer.Group({
                                layers: [lyr_SBStrfallschutz_23,lyr_SBSttzen_24,lyr_SBDenkmalbereichssatzung_25,lyr_SBVariantenprfung_26,lyr_Geltungsbereich_27,lyr_SBLageplan_28,lyr_Entwsserungsflchen_29,lyr_Haltungen_30,lyr_Schchte_31,],
                                fold: 'close',
                                title: 'BPlan 1257 - Seilbahn - Aufst. Beschluss'});
var group_BPlan1294HngebrckeVerffBeschluss = new ol.layer.Group({
                                layers: [lyr_Geltungsbereich_13,lyr_Planteil3_14,lyr_Planteil2_15,lyr_Planteil1_16,lyr_Buswendeschleife3unten_17,lyr_Buswendeschleife2oben_18,lyr_Buswendeschleife1_19,lyr_WeitereFlchen_20,lyr_TeilaufhebungLSG_21,lyr_HerausnahmeLSGLSV1975_22,],
                                fold: 'open',
                                title: 'BPlan 1294 - Hängebrücke - Veröff. Beschluss'});
var group_WeitereBUGAPlne = new ol.layer.Group({
                                layers: [lyr_1292BUGA1Tesche_11,lyr_1212BUGA5Lokschuppenareal_12,],
                                fold: 'close',
                                title: 'Weitere BUGA Pläne'});
var group_Gewerbe28RPDnderung34ha = new ol.layer.Group({
                                layers: [lyr_DornerWeg_7,lyr_LichtscheidSd_8,lyr_SchllerWest_9,lyr_Schmiedestrae_10,],
                                fold: 'close',
                                title: 'Gewerbe - 28. RPD Änderung (34ha)'});
var group_Verwaltungsgrenzen = new ol.layer.Group({
                                layers: [lyr_WuppertalStadtgebiet_6,],
                                fold: 'close',
                                title: 'Verwaltungsgrenzen'});
var group_Basiskarten = new ol.layer.Group({
                                layers: [lyr_OpenStreetMap_0,lyr_OpenTopoMap_1,lyr_Gmaps_2,lyr_AmtlicheBasiskartegrau_3,lyr_WuppertalerOrthofoto2024_4,lyr_Reliefschummerung_5,],
                                fold: 'open',
                                title: 'Basiskarten'});

lyr_OpenStreetMap_0.setVisible(true);lyr_OpenTopoMap_1.setVisible(false);lyr_Gmaps_2.setVisible(false);lyr_AmtlicheBasiskartegrau_3.setVisible(false);lyr_WuppertalerOrthofoto2024_4.setVisible(false);lyr_Reliefschummerung_5.setVisible(false);lyr_WuppertalStadtgebiet_6.setVisible(true);lyr_DornerWeg_7.setVisible(true);lyr_LichtscheidSd_8.setVisible(true);lyr_SchllerWest_9.setVisible(true);lyr_Schmiedestrae_10.setVisible(true);lyr_1292BUGA1Tesche_11.setVisible(true);lyr_1212BUGA5Lokschuppenareal_12.setVisible(true);lyr_Geltungsbereich_13.setVisible(true);lyr_Planteil3_14.setVisible(false);lyr_Planteil2_15.setVisible(false);lyr_Planteil1_16.setVisible(false);lyr_Buswendeschleife3unten_17.setVisible(false);lyr_Buswendeschleife2oben_18.setVisible(false);lyr_Buswendeschleife1_19.setVisible(false);lyr_WeitereFlchen_20.setVisible(true);lyr_TeilaufhebungLSG_21.setVisible(false);lyr_HerausnahmeLSGLSV1975_22.setVisible(true);lyr_SBStrfallschutz_23.setVisible(false);lyr_SBSttzen_24.setVisible(false);lyr_SBDenkmalbereichssatzung_25.setVisible(false);lyr_SBVariantenprfung_26.setVisible(false);lyr_Geltungsbereich_27.setVisible(false);lyr_SBLageplan_28.setVisible(false);lyr_Entwsserungsflchen_29.setVisible(false);lyr_Haltungen_30.setVisible(false);lyr_Schchte_31.setVisible(false);lyr_Geltungsbereich_32.setVisible(true);lyr_Sondergebiete_33.setVisible(true);lyr_FaunaNachweise_34.setVisible(false);lyr_FledertiereKnigshhe_35.setVisible(false);lyr_Fledertiere_36.setVisible(false);lyr_HhlenbumeHorstbume_37.setVisible(false);lyr_LuftleitbahnenHitzeGutachten2019_38.setVisible(false);lyr_KlimarelevanteFreiflchenHitzeGutachten2019_39.setVisible(false);lyr_HitzeinselnSzenario2050Gutachten2019_40.setVisible(false);lyr_HitzeinselnIstZustandGutachten2019_41.setVisible(false);lyr_HitzeinselnstarkIstZustandGutachten2019_42.setVisible(false);lyr_Klimafunktionskarte_43.setVisible(false);lyr_PlanhinweiskarteKlimaXklimatischlufthygienischerSchutzbereich_44.setVisible(false);lyr_LandschaftsplneFestsetzungstexte_45.setVisible(false);lyr_LandschaftsplanWestFestsetzungskarte_46.setVisible(false);lyr_LandschaftsplanWestEntwicklungskarte_47.setVisible(false);lyr_LandschaftsplanOstFestsetzungskarte_48.setVisible(false);lyr_LandschaftsplanOstEntwicklungskarte_49.setVisible(false);lyr_LandschaftsplanNordFestsetzungskarte_50.setVisible(false);lyr_LandschaftsplanNordEntwicklungskarte_51.setVisible(false);lyr_LandschaftsplanGelpeFestsetzungskarte_52.setVisible(false);lyr_LandschaftsplanGelpeEntwicklungskarte_53.setVisible(false);lyr_LandschaftsundNaturschutz_54.setVisible(false);lyr_BdenalsLebensraumjebraundestobedeutsam_55.setVisible(false);lyr_BdenfrdasKlimajerotdestoBedeutung_56.setVisible(false);lyr_BdenundWasserhaushaltblauhochgelbgering_57.setVisible(false);lyr_GesamtbewertungderBodenfunktionenmittlerehohesehrhoheBedeutung_58.setVisible(false);lyr_EinzelbaumKronenumringe2025twin4tree_59.setVisible(false);lyr_EinzelbaumKronenumringetwin4tree_60.setVisible(false);lyr_EinzelbaumStammpositionen2025twin4tree_61.setVisible(false);lyr_EinzelbaumStammpositionentwin4tree_62.setVisible(false);lyr_EinzelbaumBaumartentwin4tree_63.setVisible(false);lyr_BaumdateistdtischeEinzelbume_64.setVisible(false);lyr_Naturdenkmler_65.setVisible(false);lyr_FNPnderungsverfahrenrechtsverbindlich_66.setVisible(false);lyr_FNPnderungsverfahrenimVerfahren_67.setVisible(false);lyr_FNPnderungsverfahrenalle_68.setVisible(false);lyr_FNPArbeitskarteaktualisiertXplan_69.setVisible(false);lyr_FNPnichtgenehmigteFlchennachrichtlbernahmen_70.setVisible(false);lyr_FNP2005Rechtsplan_71.setVisible(false);lyr_FNP2005_72.setVisible(false);lyr_BPlanVerfahrenrechtsverbindlich_73.setVisible(false);lyr_BPlanVerfahrenimVerfahren_74.setVisible(false);lyr_Talachse_75.setVisible(false);lyr_FlchenanGrnanlagen_76.setVisible(false);lyr_BedeutsameTeilrume_77.setVisible(false);lyr_Denkmalbereichssatzungenrechtsverbindlich_78.setVisible(false);lyr_Kleingrten_79.setVisible(false);lyr_Gewerbelrm2022DayEveningNight_80.setVisible(false);lyr_Gewerbelrm2022Night_81.setVisible(false);lyr_VerkehrslrmBahn2022DayEveningNight_82.setVisible(false);lyr_VerkehrslrmBahn2022Night_83.setVisible(false);lyr_VerkehrslrmSchwebebahn2022DayEveningNight_84.setVisible(false);lyr_VerkehrslrmSchwebebahnStrae2022Night_85.setVisible(false);lyr_VerkehrslrmStrae2022DayEveningNight_86.setVisible(false);lyr_VerkehrslrmStrae2022Night_87.setVisible(false);lyr_Landschaftsschutzgebiete_88.setVisible(false);lyr_FFHGebiete_89.setVisible(false);lyr_Naturschutzgebiete_90.setVisible(false);lyr_BiotopkatasterFlche_91.setVisible(false);lyr_BiotoptypenFlche_92.setVisible(false);lyr_Biotopverbundflaechen_93.setVisible(false);lyr_VerordnungersetzendeVertragsflche_94.setVisible(false);lyr_BereichefrdenSchutzderNatur_95.setVisible(false);lyr_geschtzteBiotopeFlche_96.setVisible(false);lyr_FlurstimEigentumderStadtWuppertal2024_09_02_97.setVisible(false);lyr_Kompensationsflchenbestehendverffentlicht_98.setVisible(false);lyr_KompensationBUGA1257_1294AlleFlurstuecke_99.setVisible(false);
var layersList = [group_Basiskarten,group_Verwaltungsgrenzen,group_Gewerbe28RPDnderung34ha,group_WeitereBUGAPlne,group_BPlan1294HngebrckeVerffBeschluss,group_BPlan1257SeilbahnAufstBeschluss,group_BPlan1257SeilbahnVerffBeschluss,group_BSMW2023kolErsteinsch,group_WMSWuppertalKlima,group_WMSWuppertalLandschaftsplne,group_WMSWuppertalBumeBoden,group_WMSWuppertalPlanung,group_WMSWuppertalLrmDenkmalGrnanlagen,group_Linfos,group_StdtEigentum,group_KompensationzurBUGA];
lyr_WuppertalStadtgebiet_6.set('fieldAliases', {'fid': 'fid', 'STADT': 'STADT', 'FLAECHE': 'FLAECHE', 'Fläche2': 'Fläche2', });
lyr_DornerWeg_7.set('fieldAliases', {'id': 'id', 'Nsme': 'Nsme', });
lyr_LichtscheidSd_8.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_SchllerWest_9.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_Schmiedestrae_10.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_WeitereFlchen_20.set('fieldAliases', {'fid': 'fid', 'Bezeichnung': 'Bezeichnung', });
lyr_HerausnahmeLSGLSV1975_22.set('fieldAliases', {'fid': 'fid', 'Beschreibung': 'Beschreibung', });
lyr_Sondergebiete_33.set('fieldAliases', {'fid': 'fid', 'Bezeichnung': 'Bezeichnung', 'GH': 'GH', });
lyr_Biotopverbundflaechen_93.set('fieldAliases', {'LOCALID': 'LOCALID', 'DOMAINOBJE': 'DOMAINOBJE', 'BEDEUTUNG1': 'BEDEUTUNG1', 'LINK': 'LINK', });
lyr_FlurstimEigentumderStadtWuppertal2024_09_02_97.set('fieldAliases', {'GEM': 'GEM', 'FLUR': 'FLUR', 'FLURSTZ': 'FLURSTZ', 'FLURSTN': 'FLURSTN', });
lyr_KompensationBUGA1257_1294AlleFlurstuecke_99.set('fieldAliases', {'fid': 'fid', 'kreis': 'kreis', 'flstkennz': 'flstkennz', 'idflurst': 'idflurst', 'oid': 'oid', 'aktualit': 'aktualit', 'gemarkung': 'gemarkung', 'gemaschl': 'gemaschl', 'flur': 'flur', 'flurschl': 'flurschl', 'flstnrzae': 'flstnrzae', 'flstnrnen': 'flstnrnen', 'regbezirk': 'regbezirk', 'regbezschl': 'regbezschl', 'kreisschl': 'kreisschl', 'gemeinde': 'gemeinde', 'gmdschl': 'gmdschl', 'land': 'land', 'landschl': 'landschl', 'layer': 'layer', 'path': 'path', 'Fläche': 'Fläche', });
lyr_WuppertalStadtgebiet_6.set('fieldImages', {'fid': 'TextEdit', 'STADT': 'TextEdit', 'FLAECHE': 'TextEdit', 'Fläche2': 'TextEdit', });
lyr_DornerWeg_7.set('fieldImages', {'id': 'TextEdit', 'Nsme': 'TextEdit', });
lyr_LichtscheidSd_8.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_SchllerWest_9.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_Schmiedestrae_10.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', });
lyr_WeitereFlchen_20.set('fieldImages', {'fid': 'TextEdit', 'Bezeichnung': 'TextEdit', });
lyr_HerausnahmeLSGLSV1975_22.set('fieldImages', {'fid': 'TextEdit', 'Beschreibung': 'TextEdit', });
lyr_Sondergebiete_33.set('fieldImages', {'fid': 'TextEdit', 'Bezeichnung': 'TextEdit', 'GH': 'Range', });
lyr_Biotopverbundflaechen_93.set('fieldImages', {'LOCALID': 'TextEdit', 'DOMAINOBJE': 'TextEdit', 'BEDEUTUNG1': 'TextEdit', 'LINK': 'TextEdit', });
lyr_FlurstimEigentumderStadtWuppertal2024_09_02_97.set('fieldImages', {'GEM': 'TextEdit', 'FLUR': 'TextEdit', 'FLURSTZ': 'TextEdit', 'FLURSTN': 'TextEdit', });
lyr_KompensationBUGA1257_1294AlleFlurstuecke_99.set('fieldImages', {'fid': 'TextEdit', 'kreis': 'TextEdit', 'flstkennz': 'TextEdit', 'idflurst': 'TextEdit', 'oid': 'TextEdit', 'aktualit': 'TextEdit', 'gemarkung': 'TextEdit', 'gemaschl': 'TextEdit', 'flur': 'TextEdit', 'flurschl': 'TextEdit', 'flstnrzae': 'TextEdit', 'flstnrnen': 'TextEdit', 'regbezirk': 'TextEdit', 'regbezschl': 'TextEdit', 'kreisschl': 'TextEdit', 'gemeinde': 'TextEdit', 'gmdschl': 'TextEdit', 'land': 'TextEdit', 'landschl': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'Fläche': 'TextEdit', });
lyr_WuppertalStadtgebiet_6.set('fieldLabels', {'fid': 'header label - visible with data', 'STADT': 'header label - visible with data', 'FLAECHE': 'header label - visible with data', 'Fläche2': 'header label - visible with data', });
lyr_DornerWeg_7.set('fieldLabels', {'id': 'hidden field', 'Nsme': 'header label - visible with data', });
lyr_LichtscheidSd_8.set('fieldLabels', {'id': 'hidden field', 'Name': 'header label - visible with data', });
lyr_SchllerWest_9.set('fieldLabels', {'id': 'hidden field', 'Name': 'header label - visible with data', });
lyr_Schmiedestrae_10.set('fieldLabels', {'id': 'hidden field', 'Name': 'header label - visible with data', });
lyr_WeitereFlchen_20.set('fieldLabels', {'fid': 'hidden field', 'Bezeichnung': 'header label - visible with data', });
lyr_HerausnahmeLSGLSV1975_22.set('fieldLabels', {'fid': 'hidden field', 'Beschreibung': 'header label - visible with data', });
lyr_Sondergebiete_33.set('fieldLabels', {'fid': 'hidden field', 'Bezeichnung': 'header label - visible with data', 'GH': 'header label - visible with data', });
lyr_Biotopverbundflaechen_93.set('fieldLabels', {'LOCALID': 'hidden field', 'DOMAINOBJE': 'header label - visible with data', 'BEDEUTUNG1': 'header label - visible with data', 'LINK': 'header label - visible with data', });
lyr_FlurstimEigentumderStadtWuppertal2024_09_02_97.set('fieldLabels', {'GEM': 'header label - visible with data', 'FLUR': 'header label - visible with data', 'FLURSTZ': 'header label - visible with data', 'FLURSTN': 'header label - visible with data', });
lyr_KompensationBUGA1257_1294AlleFlurstuecke_99.set('fieldLabels', {'fid': 'hidden field', 'kreis': 'header label - visible with data', 'flstkennz': 'hidden field', 'idflurst': 'hidden field', 'oid': 'hidden field', 'aktualit': 'header label - visible with data', 'gemarkung': 'header label - visible with data', 'gemaschl': 'hidden field', 'flur': 'header label - visible with data', 'flurschl': 'hidden field', 'flstnrzae': 'header label - visible with data', 'flstnrnen': 'header label - visible with data', 'regbezirk': 'hidden field', 'regbezschl': 'hidden field', 'kreisschl': 'hidden field', 'gemeinde': 'header label - visible with data', 'gmdschl': 'hidden field', 'land': 'hidden field', 'landschl': 'hidden field', 'layer': 'header label - visible with data', 'path': 'hidden field', 'Fläche': 'header label - visible with data', });
lyr_KompensationBUGA1257_1294AlleFlurstuecke_99.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});