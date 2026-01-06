var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_DataKemiskinan_1 = new ol.format.GeoJSON();
var features_DataKemiskinan_1 = format_DataKemiskinan_1.readFeatures(json_DataKemiskinan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DataKemiskinan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DataKemiskinan_1.addFeatures(features_DataKemiskinan_1);
var lyr_DataKemiskinan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DataKemiskinan_1, 
                style: style_DataKemiskinan_1,
                popuplayertitle: 'Data Kemiskinan',
                interactive: true,
    title: 'Data Kemiskinan<br />\
    <img src="styles/legend/DataKemiskinan_1_0.png" /> 3.8 - 4.2<br />\
    <img src="styles/legend/DataKemiskinan_1_1.png" /> 4.2 - 6.83<br />\
    <img src="styles/legend/DataKemiskinan_1_2.png" /> 6.83 - 8.71<br />\
    <img src="styles/legend/DataKemiskinan_1_3.png" /> 8.71 - 11.22<br />\
    <img src="styles/legend/DataKemiskinan_1_4.png" /> 11.22 - 14.15<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_DataKemiskinan_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_DataKemiskinan_1];
lyr_DataKemiskinan_1.set('fieldAliases', {'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'METADATA': 'METADATA', 'UPDATED': 'UPDATED', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Kode': 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Kode', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_field_3': 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_field_3', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Garis Kemiskinan (Rp/kapita/bln)': 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Garis Kemiskinan (Rp/kapita/bln)', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Jumlah Penduduk Miskin (ribu jiwa)': 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Jumlah Penduduk Miskin (ribu jiwa)', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Persentase Penduduk Miskin (persen)': 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Persentase Penduduk Miskin (persen)', '2023_Rapi_Kode': '2023_Rapi_Kode', '2023_Rapi_Garis_Kemiskinan': '2023_Rapi_Garis_Kemiskinan', '2023_Rapi_Jumlah_Penduduk_Miskin': '2023_Rapi_Jumlah_Penduduk_Miskin', '2023_Rapi_Persentase_Penduduk_Miskin': '2023_Rapi_Persentase_Penduduk_Miskin', '2024_Rapi_Kode': '2024_Rapi_Kode', '2024_Rapi_Garis_Kemiskinan': '2024_Rapi_Garis_Kemiskinan', '2024_Rapi_Jumlah_Penduduk_Miskin': '2024_Rapi_Jumlah_Penduduk_Miskin', '2024_Rapi_Persentase_Penduduk_Miskin': '2024_Rapi_Persentase_Penduduk_Miskin', });
lyr_DataKemiskinan_1.set('fieldImages', {'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'METADATA': 'TextEdit', 'UPDATED': 'TextEdit', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Kode': 'TextEdit', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_field_3': 'TextEdit', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Garis Kemiskinan (Rp/kapita/bln)': 'TextEdit', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Jumlah Penduduk Miskin (ribu jiwa)': 'TextEdit', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Persentase Penduduk Miskin (persen)': 'TextEdit', '2023_Rapi_Kode': 'TextEdit', '2023_Rapi_Garis_Kemiskinan': 'Range', '2023_Rapi_Jumlah_Penduduk_Miskin': 'TextEdit', '2023_Rapi_Persentase_Penduduk_Miskin': 'TextEdit', '2024_Rapi_Kode': 'TextEdit', '2024_Rapi_Garis_Kemiskinan': 'Range', '2024_Rapi_Jumlah_Penduduk_Miskin': 'TextEdit', '2024_Rapi_Persentase_Penduduk_Miskin': 'TextEdit', });
lyr_DataKemiskinan_1.set('fieldLabels', {'KDPKAB': 'hidden field', 'KDPPUM': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'METADATA': 'no label', 'UPDATED': 'hidden field', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Kode': 'hidden field', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_field_3': 'hidden field', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Garis Kemiskinan (Rp/kapita/bln)': 'no label', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Jumlah Penduduk Miskin (ribu jiwa)': 'no label', 'Kemiskinan Menurut Kabupaten_Kota di Provinsi Jawa Tengah, 2025_Persentase Penduduk Miskin (persen)': 'no label', '2023_Rapi_Kode': 'hidden field', '2023_Rapi_Garis_Kemiskinan': 'hidden field', '2023_Rapi_Jumlah_Penduduk_Miskin': 'hidden field', '2023_Rapi_Persentase_Penduduk_Miskin': 'hidden field', '2024_Rapi_Kode': 'hidden field', '2024_Rapi_Garis_Kemiskinan': 'hidden field', '2024_Rapi_Jumlah_Penduduk_Miskin': 'hidden field', '2024_Rapi_Persentase_Penduduk_Miskin': 'hidden field', });
lyr_DataKemiskinan_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});