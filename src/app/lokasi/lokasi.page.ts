import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import * as L from 'leaflet';
import { Branch } from '../models/simobile.model';

@Component({
  selector: 'app-lokasi',
  templateUrl: './lokasi.page.html',
  styleUrls: ['./lokasi.page.scss'],
  standalone: false,
})
export class LokasiPage implements OnInit {
  lat: number = 0;
  lon: number = 0;
  map: any;
  isInit: boolean = false;
  locationError: string = '';

  branches: Branch[] = [
    {
      name: 'SIMOBILE Pusat (Tenggilis)',
      address: 'Jl. Raya Kalirungkut No. 10, Surabaya',
      hours: '08.00 - 21.00 WIB',
      lat: -7.3204,
      lon: 112.7676
    },
    {
      name: 'SIMOBILE Cabang Rungkut',
      address: 'Jl. Rungkut Madya No. 45, Surabaya',
      hours: '09.00 - 21.00 WIB',
      lat: -7.3318,
      lon: 112.7852
    },
    {
      name: 'SIMOBILE Cabang Wonokromo',
      address: 'Jl. Ahmad Yani No. 88, Surabaya',
      hours: '08.30 - 20.30 WIB',
      lat: -7.3025,
      lon: 112.7375
    }
  ];

  constructor(private cdr: ChangeDetectorRef) { }

  ngOnInit() { }

  ionViewDidEnter() {
    this.getCoordinates();
  }

  getCoordinates() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.lat = position.coords.latitude;
          this.lon = position.coords.longitude;
          this.locationError = '';
          this.initializeMap(true);
          this.cdr.markForCheck();
        },
        (error) => {
          this.locationError = 'Izin lokasi tidak aktif. Peta diarahkan ke cabang utama.';
          this.lat = this.branches[0].lat;
          this.lon = this.branches[0].lon;
          this.initializeMap(false);
          this.cdr.markForCheck();
        }
      );
    } else {
      this.locationError = 'Geolocation tidak didukung browser ini.';
      this.lat = this.branches[0].lat;
      this.lon = this.branches[0].lon;
      this.initializeMap(false);
      this.cdr.markForCheck();
    }
  }

  initializeMap(hasUserLocation: boolean) {
    if (this.isInit && this.map) {
      this.map.invalidateSize();
      return;
    }

    this.map = L.map('map').setView([this.branches[0].lat, this.branches[0].lon], 13);

    const tileLayer = L.tileLayer(
      'https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
      { maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2', 'mt3'] }
    );
    tileLayer.addTo(this.map);

    const branchIcon = L.icon({
      iconUrl: 'assets/icon/favicon.png',
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -35]
    });

    for (let i = 0; i < this.branches.length; i++) {
      const b = this.branches[i];
      const marker = L.marker([b.lat, b.lon], { icon: branchIcon });
      marker.addTo(this.map);
      marker.bindPopup(
        '<b>' + b.name + '</b><br>' +
        'Alamat: ' + b.address + '<br>' +
        'Jam Operasional: ' + b.hours
      );
    }

    if (hasUserLocation) {
      const userMarker = L.marker([this.lat, this.lon], { icon: branchIcon });
      userMarker.addTo(this.map);
      userMarker.bindPopup('<b>Lokasi Anda Saat Ini</b>');
    }

    this.isInit = true;
  }

  focusBranch(branch: Branch) {
    if (this.map) {
      this.map.flyTo([branch.lat, branch.lon], 15);
    }
  }
}