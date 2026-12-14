import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SurahModel } from '../../core/models/SurahModel';
import { AyahModel } from '../../core/models/AyahModel';
import { ActivatedRoute, Params } from '@angular/router';
import { StringResource } from '../../core/resources/StringResource';
import { ShortCutsResource } from '../../core/resources/ShortCutsResource';
import { UtiltitiesService } from '../../core/services/Utiltities.Service';
import { DataService } from '../../core/services/Data.Service';

@Component({
  selector: 'app-main-body',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './main-body.component.html',
  styleUrls: ['../../app.component.scss', './main-body.component.scss']
})

export class MainBodyComponent implements OnInit {
  Strings = StringResource;
  AyahsList: AyahModel[] = [];
  SurahsList: SurahModel[] = [];
  ShortCustsList = ShortCutsResource.ShortCustList;
  deviceType: string;

  constructor(
    private router: Router,
    private activeRoute: ActivatedRoute,
    private utilities: UtiltitiesService
  ) { }

  //Run on Strat
  async ngOnInit() {
    this.activeRoute.params.subscribe((params: Params) => this.deviceType = params['DeviceType']);
    sessionStorage.setItem('deviceType', this.deviceType);

    if (sessionStorage.getItem('deviceType') == "WLog") {
      this.utilities.SetElementStyle('headerId', 'display', "none");
      this.utilities.SetElementStyle('footerId', 'display', "none");
      this.utilities.SetElementStyle('mainDivMainBody', 'minHeight', "100vh");
    }

    this.SurahsList = await DataService.GetSurahsData();
    this.AyahsList = await DataService.GetAyasData();

    this.utilities.SetElementStyle('spinnerLoadId', 'display', "none");
  }

  //Go to Quran Page by Juz
  gotoQuranPageByJuz(JuzNumber: number): void {
    let pageNr = Number(this.AyahsList.filter(x => x.Juz == JuzNumber)[0].PageNr);
    this.router.navigate(['/quran', pageNr]);
  }

  //Go to Quran Page by Page
  gotoQuranPageByPage(PageNumber: number): void {
    this.router.navigate(['/quran', PageNumber]);
  }
}
