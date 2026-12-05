
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ChatMessage {
  text: string;
  sender: 'bot' | 'user';
}

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-assistant.component.html',
  styleUrl: './ai-assistant.component.css'
})

export class AiAssistantComponent {

  isOpen = false;

  userMessage = '';

  messages: ChatMessage[] = [
    {
      sender: 'bot',
      text: "Hi! I'm Daisy 🌸\n\nWelcome to your Interior Design Buddy! Ask me anything about home decoration, room designs, colours, furniture and more. 💗"
    }
  ];

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  askSuggestion(question: string) {
    this.userMessage = question;
    this.sendMessage();
  }

  sendMessage() {

    const question = this.userMessage.trim();

    if (!question) {
      return;
    }

    this.messages.push({
      sender: 'user',
      text: question
    });

    this.userMessage = '';

    const reply = this.getDaisyReply(question.toLowerCase());

    this.messages.push({
      sender: 'bot',
      text: reply
    });

  }

  getDaisyReply(question: string): string {

    // Greeting
    if (/\b(hi|hello|hey|hii|good morning|good evening)\b/.test(question)) {
      return "Hello! 🌸 I'm Daisy, your Interior Design Buddy. What would you like to design today? 💗";
    }

    // Bedroom
    if (question.includes('bedroom') || question.includes('bed')) {
      return "🛏️ Bedroom Design Ideas:\n\n1. Choose pastel colours like cream, beige or lavender.\n2. Add beautiful bedside lamps.\n3. Use a stylish headboard.\n4. Add soft curtains and comfortable bedsheets.\n5. Use warm lighting for a peaceful atmosphere.\n\nA beautiful bedroom should feel relaxing! 💗";
    }

    // Living Room
    if (question.includes('living room') || question.includes('hall') || question.includes('sofa')) {
      return "🏡 Living Room Ideas:\n\n1. Choose a comfortable sofa.\n2. Add a beautiful centre table.\n3. Use light wall colours.\n4. Decorate with indoor plants.\n5. Add stylish wall paintings.\n6. Use warm ceiling lights.\n\nKeep your living room elegant and welcoming! ✨";
    }

    // Dining Room
    if (question.includes('dining') || question.includes('dinner')) {
      return "🍽️ Dining Room Ideas:\n\n1. Choose a wooden dining table.\n2. Add comfortable chairs.\n3. Use pendant lights above the table.\n4. Add a beautiful centrepiece.\n5. Choose warm and welcoming colours.\n\nMake every meal special! ❤️";
    }

    // Kitchen
    if (question.includes('kitchen') || question.includes('modular')) {
      return "🍳 Modern Kitchen Ideas:\n\n1. Try white and wooden cabinets.\n2. Use space-saving storage.\n3. Choose easy-to-clean countertops.\n4. Add proper lighting.\n5. Use drawers and organizers.\n6. Keep the kitchen well ventilated.\n\nA beautiful kitchen should also be practical! 🌷";
    }

    // Washroom
    if (question.includes('washroom') || question.includes('bathroom') || question.includes('toilet')) {
      return "🚿 Washroom Design Ideas:\n\n1. Use light-coloured tiles.\n2. Add a large mirror.\n3. Choose modern bathroom fittings.\n4. Add proper ventilation.\n5. Use storage shelves.\n6. Keep the floor slip-resistant.\n\nCreate a clean and refreshing space! 💜";
    }

    // Prayer Room
    if (question.includes('prayer') || question.includes('pooja') || question.includes('mandir')) {
      return "🙏 Prayer Room Ideas:\n\n1. Use a beautiful wooden mandir.\n2. Choose cream or white colours.\n3. Add soft warm lighting.\n4. Decorate with traditional patterns.\n5. Keep the space peaceful and organized.\n\nCreate a peaceful corner for your home! 🌸";
    }

    // Study Room
    if (question.includes('study') || question.includes('office') || question.includes('work desk')) {
      return "📚 Study Room Ideas:\n\n1. Choose a comfortable study chair.\n2. Place your desk near natural light.\n3. Add bookshelves.\n4. Use simple wall colours.\n5. Keep the desk organized.\n6. Add a suitable table lamp.\n\nA clean space helps you focus! ✨";
    }

    // Gym Room
    if (question.includes('gym') || question.includes('fitness') || question.includes('workout')) {
      return "💪 Home Gym Ideas:\n\n1. Use durable, non-slip flooring.\n2. Add a large mirror.\n3. Keep enough space for exercise.\n4. Add proper ventilation.\n5. Use wall racks for equipment.\n6. Choose bright lighting.\n\nMake your fitness corner motivating! 💪";
    }

    // Colours
    if (question.includes('colour') || question.includes('color') || question.includes('paint')) {
      return "🎨 Beautiful Colour Combinations:\n\n1. Cream + Brown – Warm and elegant.\n2. White + Grey – Modern and simple.\n3. Pink + White – Soft and cute.\n4. Sage Green + Beige – Natural and peaceful.\n5. Navy Blue + Gold – Rich and luxurious.\n6. Lavender + White – Calm and refreshing.\n\nChoose colours according to your room size and lighting! 🌸";
    }

    // Furniture
    if (question.includes('furniture') || question.includes('table') || question.includes('chair')) {
      return "🛋️ Furniture Suggestions:\n\n1. Choose furniture according to room size.\n2. Prefer multifunctional furniture.\n3. Select comfortable sofas and chairs.\n4. Use storage beds in small bedrooms.\n5. Choose colours that match your interiors.\n\nAlways measure your room before buying furniture! 💗";
    }

    // Small Room
    if (question.includes('small room') || question.includes('small house') || question.includes('space')) {
      return "🏠 Ideas for Small Spaces:\n\n1. Use light wall colours.\n2. Choose foldable furniture.\n3. Use wall-mounted shelves.\n4. Add mirrors to create a spacious feeling.\n5. Avoid too much decoration.\n6. Use furniture with hidden storage.\n\nSmall spaces can also look beautiful! ✨";
    }

    // Budget
    if (question.includes('budget') || question.includes('cheap') || question.includes('low cost') || question.includes('affordable')) {
      return "💰 Budget-Friendly Interior Ideas:\n\n1. Repaint old furniture.\n2. Use affordable curtains and cushions.\n3. Add indoor plants.\n4. Try DIY wall decorations.\n5. Use simple lighting.\n6. Reuse and rearrange existing furniture.\n\nYou don't need a big budget to create a beautiful home! ❤️";
    }

    // Modern Design
    if (question.includes('modern') || question.includes('design style') || question.includes('minimalist')) {
      return "✨ Modern Interior Design Tips:\n\n1. Choose simple furniture.\n2. Use neutral colours.\n3. Avoid unnecessary decoration.\n4. Add elegant lighting.\n5. Use natural materials.\n6. Keep spaces clean and organized.\n\nSimple designs can look very luxurious! 🏡";
    }

    // Wall Decoration
    if (question.includes('wall') || question.includes('decoration') || question.includes('decor')) {
      return "🖼️ Wall Decoration Ideas:\n\n1. Create a photo gallery wall.\n2. Add beautiful wall paintings.\n3. Try textured wall paint.\n4. Use decorative mirrors.\n5. Add floating shelves.\n6. Try wallpaper with simple patterns.\n\nMake your walls express your personality! 🌷";
    }

    // Lighting
    if (question.includes('light') || question.includes('lighting') || question.includes('lamp')) {
      return "💡 Lighting Ideas:\n\n1. Use warm lights for bedrooms.\n2. Add pendant lights in dining rooms.\n3. Use ceiling lights in living rooms.\n4. Add task lighting to study desks.\n5. Use natural sunlight whenever possible.\n\nGood lighting makes every room more beautiful! ✨";
    }

    // Thank you
    if (question.includes('thank')) {
      return "Aww! You're welcome! 💗 I'm always happy to help you create a beautiful home. Ask me whenever you need interior design ideas! 🌸";
    }

    // Default reply
    return "🌸 I'm Daisy, your Interior Design Assistant!\n\nI can help you with:\n\n🏡 Living Room Designs\n🛏️ Bedroom Ideas\n🍳 Kitchen Designs\n🎨 Colour Combinations\n🛋️ Furniture Suggestions\n💡 Lighting Ideas\n💰 Budget-Friendly Interiors\n\nPlease ask me an interior design-related question. I would love to help you! 💗";
  }

}

