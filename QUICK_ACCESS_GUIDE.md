# 🚀 Quick Access Guide - Ice Breakers & Commands

## Access URL
```
http://192.168.1.150:81/botcreation
```

## Steps to View

1. **Login** (if not already)
   - Username: admin user for tenant 7
   - Navigate to bot creation

2. **Select Bot**
   - Click on **"Restaurant Bot"** (ID: 2)
   - Bot Hub interface loads

3. **View Ice Breakers**
   - Click **"Ice Breakers"** tab
   - See 6 sample ice breakers with visual cards
   - View analytics dashboard

4. **View Commands**
   - Click **"Commands"** tab  
   - See 7 sample commands with quick access
   - Test commands and view help

## Sample Data Quick Reference

### Ice Breakers (6)
1. View Menu → "📖 See Menu"
2. Make Reservation → "🍽️ Reserve Table"
3. Order Takeaway → "🛍️ Order Now"
4. Today's Special → "⭐ Daily Special"
5. Contact Us → "📞 Contact"
6. Special Offers → "🎁 Offers"

### Commands (7)
1. `/help` or `/h` - Show all commands
2. `/menu` or `/m` - View menu
3. `/order` or `/o` - Place order
4. `/status` or `/track` - Track order
5. `/hours` or `/time` - Opening hours
6. `/location` or `/address` - Get location
7. `/contact` or `/info` - Contact info

## Database Info

**Tables:**
- `bot_ice_breakers` - 6 records for bot_id=2
- `bot_commands` - 7 records for bot_id=2

**Tenant:** 7
**Bot ID:** 2
**Bot Name:** Restaurant Bot

## Files

**Components:**
- `/src/components/container/botcreation/IceBreakersManager.jsx`
- `/src/components/container/botcreation/CommandsManager.jsx`

**Documentation:**
- `/var/www/html/waba-business-source/ICE_BREAKERS_COMMANDS_DEMO.md`
- `/var/www/html/waba-business-source/QUICK_ACCESS_GUIDE.md` (this file)
