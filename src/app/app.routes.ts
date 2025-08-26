import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Forum } from './forum/components/forum/forum';
import { Profile } from './profile/components/profile/profile';
import { CampaignMenu } from './campaigns/components/campaign-menu/campaign-menu';
import { CharacterMenu } from './characters/components/character-menu/character-menu';
import { CampaignDetailed } from './campaigns/components/campaign-layout/campaign-detailed/campaign-detailed'; 
import { CharacterCreator } from './characters/components/character-creator/character-creator';
import { TxtDetailed } from './txtModule/components/txt-detailed/txt-detailed';
import { CampaignLayout } from './campaigns/components/campaign-layout/campaign-layout';
import { CharacterDetailed } from './characters/components/character-detailed/character-detailed';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'foro', component: Forum },
    { path: 'profile', component: Profile },
     { path: 'campaigns', component: CampaignMenu },
    {
        path: 'campaigns/:id',
        component: CampaignLayout,
        children: [
            { path: '', component: CampaignDetailed },
            { path: 'txtModule/:txtId', component: TxtDetailed },
            { path: 'character/:characterId', component: CharacterDetailed } 
        ]
    },
    { path: 'characters', component: CharacterMenu },
    { path: 'characters/character-creator', component: CharacterCreator },
    { path: '**', redirectTo: 'home' } // ruta comodín por si escriben algo no definido
];
