"""
WebSocket consumers for real-time data streaming
"""

import json
from channels.generic.websocket import AsyncWebsocketConsumer
from asgiref.sync import sync_to_async


class DashboardConsumer(AsyncWebsocketConsumer):
    """Consumer for real-time dashboard updates"""
    
    async def connect(self):
        self.room_group_name = 'dashboard_updates'
        
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )
        
        await self.accept()
    
    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )
    
    async def receive(self, text_data):
        pass
    
    async def dashboard_update(self, event):
        """Send dashboard update to WebSocket"""
        await self.send(text_data=json.dumps({
            'type': 'dashboard_update',
            'data': event['data']
        }))


class FeedConsumer(AsyncWebsocketConsumer):
    """Consumer for real-time content feed"""
    
    async def connect(self):
        self.room_group_name = 'live_feed'
        
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )
        
        await self.accept()
    
    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )
    
    async def receive(self, text_data):
        pass
    
    async def new_post(self, event):
        """Send new post to WebSocket"""
        await self.send(text_data=json.dumps({
            'type': 'new_post',
            'data': event['data']
        }))
