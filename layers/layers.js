var wms_layers = [];


        var lyr_DarkMatternolabelsretina_0 = new ol.layer.Tile({
            'title': 'Dark Matter [no labels] (retina)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 4.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}@2x.png'
            })
        });
var format_ACC_1 = new ol.format.GeoJSON();
var features_ACC_1 = format_ACC_1.readFeatures(json_ACC_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ACC_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ACC_1.addFeatures(features_ACC_1);
var lyr_ACC_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ACC_1, 
                style: style_ACC_1,
                popuplayertitle: 'ACC',
                interactive: false,
                title: '<img src="styles/legend/ACC_1.png" /> ACC'
            });
var format_REASDECONSERVACIN_2 = new ol.format.GeoJSON();
var features_REASDECONSERVACIN_2 = format_REASDECONSERVACIN_2.readFeatures(json_REASDECONSERVACIN_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_REASDECONSERVACIN_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_REASDECONSERVACIN_2.addFeatures(features_REASDECONSERVACIN_2);
var lyr_REASDECONSERVACIN_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_REASDECONSERVACIN_2, 
                style: style_REASDECONSERVACIN_2,
                popuplayertitle: 'ÁREAS DE CONSERVACIÓN',
                interactive: true,
    title: 'ÁREAS DE CONSERVACIÓN<br />\
    <img src="styles/legend/REASDECONSERVACIN_2_0.png" /> Monumento Nacional<br />\
    <img src="styles/legend/REASDECONSERVACIN_2_1.png" /> Monumento Natural<br />\
    <img src="styles/legend/REASDECONSERVACIN_2_2.png" /> Parque Nacional<br />\
    <img src="styles/legend/REASDECONSERVACIN_2_3.png" /> Refugio Nacional de Vida Silvestre<br />\
    <img src="styles/legend/REASDECONSERVACIN_2_4.png" /> Reserva Biologica<br />\
    <img src="styles/legend/REASDECONSERVACIN_2_5.png" /> Reserva Forestal<br />\
    <img src="styles/legend/REASDECONSERVACIN_2_6.png" /> Zona Protectora<br />' });

lyr_DarkMatternolabelsretina_0.setVisible(true);lyr_ACC_1.setVisible(true);lyr_REASDECONSERVACIN_2.setVisible(true);
var layersList = [lyr_DarkMatternolabelsretina_0,lyr_ACC_1,lyr_REASDECONSERVACIN_2];
lyr_ACC_1.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'codigo_ac': 'codigo_ac', 'nombre_ac': 'nombre_ac', 'siglas_ac': 'siglas_ac', 'regmplan': 'regmplan', 'decreto': 'decreto', 'area_ha': 'area_ha', 'shape_leng': 'shape_leng', 'shape_area': 'shape_area', });
lyr_REASDECONSERVACIN_2.set('fieldAliases', {'fid': 'fid', 'codigo': 'codigo', 'nombre_asp': 'nombre_asp', 'cat_manejo': 'cat_manejo', 'estatus': 'estatus', 'siglas_cat': 'siglas_cat', 'nombre_ac': 'nombre_ac', 'siglas_ac': 'siglas_ac', 'descripcio': 'descripcio', 'a_creacion': 'a_creacion', 'n_creacion': 'n_creacion', 'version': 'version', 'area_hecta': 'area_hecta', 'area_km2': 'area_km2', });
lyr_ACC_1.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'Range', 'codigo_ac': 'TextEdit', 'nombre_ac': 'TextEdit', 'siglas_ac': 'TextEdit', 'regmplan': 'TextEdit', 'decreto': 'TextEdit', 'area_ha': 'TextEdit', 'shape_leng': 'TextEdit', 'shape_area': 'TextEdit', });
lyr_REASDECONSERVACIN_2.set('fieldImages', {'fid': 'TextEdit', 'codigo': 'TextEdit', 'nombre_asp': 'TextEdit', 'cat_manejo': 'TextEdit', 'estatus': 'TextEdit', 'siglas_cat': 'TextEdit', 'nombre_ac': 'TextEdit', 'siglas_ac': 'TextEdit', 'descripcio': 'TextEdit', 'a_creacion': 'TextEdit', 'n_creacion': 'TextEdit', 'version': 'TextEdit', 'area_hecta': 'TextEdit', 'area_km2': 'TextEdit', });
lyr_ACC_1.set('fieldLabels', {'fid': 'no label', 'objectid': 'no label', 'codigo_ac': 'no label', 'nombre_ac': 'no label', 'siglas_ac': 'no label', 'regmplan': 'no label', 'decreto': 'no label', 'area_ha': 'no label', 'shape_leng': 'no label', 'shape_area': 'no label', });
lyr_REASDECONSERVACIN_2.set('fieldLabels', {'fid': 'hidden field', 'codigo': 'hidden field', 'nombre_asp': 'no label', 'cat_manejo': 'hidden field', 'estatus': 'hidden field', 'siglas_cat': 'hidden field', 'nombre_ac': 'hidden field', 'siglas_ac': 'hidden field', 'descripcio': 'hidden field', 'a_creacion': 'hidden field', 'n_creacion': 'hidden field', 'version': 'hidden field', 'area_hecta': 'hidden field', 'area_km2': 'hidden field', });
lyr_REASDECONSERVACIN_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});