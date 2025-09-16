import { Component,OnInit } from '@angular/core';

@Component({
  selector: 'app-face-snap',
  imports: [],
  templateUrl: './face-snap.html',
  styleUrl: './face-snap.scss'
})
export class FaceSnap implements OnInit {
title!:string;
description!:string;
CreatedAt!:Date;
snaps!:number
imageUrl!:string;
textButton!:string;
UserHasSnapped!:boolean

ngOnInit(): void {
  this.title="Mon premier FaceSnap";
  this.description="Une si longue lettre de mariama ba";
  this.CreatedAt=new Date();
  this.snaps=0;
  this.imageUrl= "https://cdn.pixabay.com/photo/2015/05/31/16/03/teddy-bear-792273_1280.jpg"
  this.textButton="Oh snap";
  this.UserHasSnapped=false;
}
OnSnap(): void{
  if(this.UserHasSnapped==true){
    this.snaps--;
    this.textButton="Oh snap !";
    this.UserHasSnapped=false;
  }else{
    this.snaps++;
    this.textButton="Oops, un snap en moins !";
    this.UserHasSnapped=true;

  }
}
}
