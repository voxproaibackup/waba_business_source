import { useState, useEffect, useRef } from "react";
import { Client } from "@stomp/stompjs";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  setRabbitContactList,
  setRabbitMessageList,
} from "../../../actions/whatsApp/chat";
const login = import.meta.env.VITE_web_Socket_login;
const passcode = import.meta.env.VITE_web_Socket_passcode;
const rabbitMq_url = import.meta.env.VITE_RABBIT_MQ_URL;
export default function Rabbit() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const clientRef = useRef(null);
  const handleAcknowledge = (message) => {
    if (message) {
      message.ack();
    }
  };

  const handleContactList = (data) => {
    dispatch(setRabbitContactList(data));
  };

  const handleMessageList = (data) => {
    dispatch(setRabbitMessageList(data));
  };

  useEffect(() => {
    const client = new Client({
      brokerURL: rabbitMq_url,
      connectHeaders: {
        login: login,
        passcode: passcode,
      },
      onConnect: () => {
        console.log("Connected to RabbitMQ server");
        clientRef.current = client;
        client.subscribe(
          `/queue/${localStorage.getItem("rabbitmq_id")}`,
          (message) => {
            const data = JSON.parse(message.body);
            console.log(data, "data********");
            {
              if (data.mq_type === "wabaContactList") {
                handleContactList(data);
                handleAcknowledge(message);
              }
            }
            {
              if (data.mq_type === "wabaMessageList") {
                handleMessageList(data);
                handleAcknowledge(message);
              }
            }
          },
          { ack: "client-individual" }
        );
      },
      onStompError: (frame) => {
        console.error("Broker reported error: " + frame.headers.message);
      },
    });
    client.activate();
    return () => {
      client.deactivate();
      clientRef.current = null;
    };
  }, []);
  return <div className="App"></div>;
}
