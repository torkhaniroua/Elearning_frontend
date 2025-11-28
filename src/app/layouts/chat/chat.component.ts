import { Component, ElementRef, EventEmitter, Input, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { LoginService } from 'src/app/services/login.service';
import { MessageService } from 'src/app/services/message.service';
import { OpenAIService } from 'src/app/services/open-ai-service.service';


interface ChatMessage {
  text: string;
  type: 'sender' | 'receiver';
}

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent implements OnInit {

  constructor(private _loginServie: LoginService, private _chatService: MessageService, private _openAIService: OpenAIService) { }
  sender = ""
  ngOnInit(): void {
       this.sender = this._loginServie.getAuthenticatedUser()
       this.isPremuim = this._loginServie.getUserInfo().user.isPremuim;

       this.startPolling()
  }
  @Input() title: string = 'Chat';
  @Input() receiver: string = '';
  @Input() isOpen: boolean = false;
  @Output() isOpenChange = new EventEmitter<boolean>();

  messages: ChatMessage[] = [];
  newMessage: string = '';
  pollingSubscription: Subscription | undefined;
  isPremuim: boolean = false;
  isBot = false

  @ViewChild('chatContainer') private chatContainer!: ElementRef;

  toggle() {
    this.isOpenChange.emit(!this.isOpen)
    this.isOpen = !this.isOpen
  }

  ngOnChanges(changes: SimpleChanges) {

    if (changes.isOpen) {
      this.sender = this._loginServie.getAuthenticatedUser()
      this.getMessage();
      this.isBot = false
    }
  }

  toggleBot (){
    this.isBot = ! this.isBot
    this.messages = []
  }
  startPolling() {
      this.pollingSubscription = interval(1000).subscribe(() => {
        if (!this.isBot)
            this.getMessage();
      });
    }

  getMessage() {
    if (this.isBot)
      return
    if(this._loginServie.isProfessorLoggedIn()) {
      this._chatService.getChat(this.receiver, this.sender).subscribe((data) => {
        if(data.length != this.messages.length){
        this.messages = []

      data.forEach((msg: any) => {
          const sentByProfessor = msg.senderProfessor;
          this.messages.push({
            text: msg.content,
            type: sentByProfessor ? 'sender' : 'receiver',
          });
        });
        }
      })
    }else {
      this._chatService.getChat(this.sender, this.receiver).subscribe((data) => {
        if(data.length != this.messages.length){

        this.messages = []
          data.forEach((msg: any) => {

            const sentByUser = msg.senderUser;
            this.messages.push({
              text: msg.content,
              type: sentByUser ? 'sender' : 'receiver',
            });
          });
        }
      })
    }
  }

  sendMessage() {
    if(this.isBot)
    {
      this.messages.push({
            text: this.newMessage,
            type: 'sender',
      })
      this._openAIService.formatText(this.newMessage.trim()).subscribe((result) => {
        if (result.choices && result.choices.length > 0 && result.choices[0] && result.choices[0]?.message?.content){
          this.messages.push({
            text: result.choices[0].message.content,
            type: 'receiver',
          })
        }

      })
      this.newMessage = ''
    }
    else
    {
        if (this.newMessage.trim()) {
          if( this._loginServie.isProfessorLoggedIn()) {
            this._chatService.sendMessageFromProfessor(
              this.sender,
              this.receiver,
              this.newMessage
            ).subscribe((data) => {
              this.getMessage()
            })
          }else
          {
            this._chatService.sendMessageFromUser(
              this.sender,
              this.receiver,
              this.newMessage
            ).subscribe((data) => {
              this.getMessage()})
          }
          this.newMessage = '';
          this.scrollToBottom();
        }
    }
  }

  scrollToBottom(): void {
    try {
      this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
    } catch (err) {}
  }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  ngOnDestroy() {
  if (this.pollingSubscription) {
    this.pollingSubscription.unsubscribe();
  }
}

}

