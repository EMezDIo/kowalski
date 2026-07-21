import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-control',
  imports: [],
  templateUrl: './control.html',
  styleUrl: './control.css',
})
export class Control implements OnInit, OnDestroy {

  private socket!: WebSocket;

  isMouseDown:boolean = false;
  isTouchDown:boolean = false;
  lastX:number = 0;
  lastY:number = 0;

  ngOnInit() {
    // 1. Open the connection to the FastAPI URL when the page loads
    // (Make sure the port matches where your Uvicorn server is running)
    this.socket = new WebSocket('ws://192.168.0.108:3000/ws');
    
    this.socket.onopen = () => console.log('WebSocket Tunnel Opened!');
    this.socket.onclose = () => console.log('WebSocket Tunnel Closed.');
  }
  ngOnDestroy() {
    // 2. Clean up the connection if the user leaves this page
    if (this.socket) {
      this.socket.close();
    }
  }

  SetStartMouse(event:MouseEvent){
    this.isMouseDown = true;
    this.lastX = event.offsetX;
    this.lastY = event.offsetY;
  }
  SetStartTouch(event:TouchEvent){
    this.isTouchDown = true;
    this.lastX = event.touches[0].clientX;
    this.lastY = event.touches[0].clientY;
  }
  SetStop(){
    this.isMouseDown = false;
    this.isTouchDown = false;
  }
  SendCoordsMouse(event: MouseEvent) {
    if (this.isMouseDown && this.socket.readyState === WebSocket.OPEN) {

      const elementX = event.offsetX;
      const elementY = event.offsetY;

      let deltaX = elementX - this.lastX;
      let deltaY = elementY - this.lastY;

      this.lastX = elementX;
      this.lastY = elementY;
      
      console.log(`Clicked inside the element at: X=${deltaX}, Y=${deltaY}`);
      this.socket.send(JSON.stringify({ x: deltaX, y: deltaY , device: 'mouse'}));
    }
  }
  SendCoordsTouch(event: TouchEvent) {
    if (this.isTouchDown && this.socket.readyState === WebSocket.OPEN) {
      const elementX = event.touches[0].clientX;
      const elementY = event.touches[0].clientY;

      let deltaX = elementX - this.lastX;
      let deltaY = elementY - this.lastY;

      this.lastX = elementX;
      this.lastY = elementY;
      
      console.log(`Touched inside the element at: X=${deltaX}, Y=${deltaY}`);
      this.socket.send(JSON.stringify({ x: deltaX, y: deltaY , device: 'finger'}));
    }
  }
}
