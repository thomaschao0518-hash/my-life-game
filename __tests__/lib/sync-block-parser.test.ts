import { SyncBlockParser } from '@/lib/sync-block-parser';

describe('SyncBlockParser', () => {
  beforeEach(() => {
    jest.spyOn(console, 'warn').mockImplementation(() => {});
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('extractSyncBlock', () => {
    it('should extract valid SYNC_BLOCK data', () => {
      const text = `
        一些叙述文本...
        ---SYNC_BLOCK_START---
        {
          "gameId": "test-id-123",
          "year": 2000,
          "age": 25,
          "location": "Beijing",
          "decision": "test decision",
          "summary": "test summary",
          "career": "Software Engineer",
          "worldNews": "Test world news",
          "talentRevealed": null,
          "attributes": {
            "energy": 80,
            "wealth": 50,
            "health": 90,
            "skill": 70,
            "reputation": 60,
            "happiness": 75
          },
          "personality": {
            "risk": 50,
            "discipline": 70,
            "vision": 60,
            "emotion": 40
          },
          "family": {
            "marriage": "single",
            "spouse": "",
            "children": ""
          }
        }
        ---SYNC_BLOCK_END---
        更多文本...
      `;

      const result = SyncBlockParser.extractSyncBlock(text);

      expect(result).not.toBeNull();
      expect(result?.gameId).toBe('test-id-123');
      expect(result?.year).toBe(2000);
      expect(result?.age).toBe(25);
      expect(result?.location).toBe('Beijing');
      expect(result?.attributes.energy).toBe(80);
      expect(result?.personality.risk).toBe(50);
    });

    it('should return null for text without SYNC_BLOCK', () => {
      const text = 'No SYNC_BLOCK here, just plain text.';
      const result = SyncBlockParser.extractSyncBlock(text);
      expect(result).toBeNull();
    });

    it('should handle malformed JSON gracefully', () => {
      const text = `
        ---SYNC_BLOCK_START---
        { invalid json
        ---SYNC_BLOCK_END---
      `;
      const result = SyncBlockParser.extractSyncBlock(text);
      expect(result).toBeNull();
    });

    it('should normalize attribute values to 0-100 range', () => {
      const text = `
        ---SYNC_BLOCK_START---
        {
          "gameId": "test",
          "year": 2000,
          "age": 25,
          "attributes": {
            "energy": 150,
            "wealth": -10,
            "health": 90,
            "skill": 70,
            "reputation": 60,
            "happiness": 75
          },
          "personality": {
            "risk": 50,
            "discipline": 70,
            "vision": 60,
            "emotion": 40
          },
          "family": {"marriage": "single"}
        }
        ---SYNC_BLOCK_END---
      `;

      const result = SyncBlockParser.extractSyncBlock(text);
      expect(result).not.toBeNull();
      expect(result?.attributes.energy).toBe(100); // 应该被限制为100
      expect(result?.attributes.wealth).toBe(0);   // 应该被限制为0
    });
  });

  describe('isValidAttributeSet', () => {
    it('should validate correct attribute set', () => {
      const attributes = {
        energy: 80,
        wealth: 50,
        health: 90,
        skill: 70,
        reputation: 60,
        happiness: 75,
      };
      const isValid = SyncBlockParser['isValidAttributeSet'](attributes);
      expect(isValid).toBe(true);
    });

    it('should reject incomplete attribute set', () => {
      const attributes = {
        energy: 80,
        wealth: 50,
        // 缺少其他属性
      };
      const isValid = SyncBlockParser['isValidAttributeSet'](attributes);
      expect(isValid).toBe(false);
    });

    it('should accept attributes out of range (normalization handles clamping)', () => {
      const attributes = {
        energy: 150,  // 超出范围，将在规范化阶段限制
        wealth: 50,
        health: 90,
        skill: 70,
        reputation: 60,
        happiness: 75,
      };
      const isValid = SyncBlockParser['isValidAttributeSet'](attributes);
      expect(isValid).toBe(true);
    });
  });

  describe('extractTextContent', () => {
    it('should extract text content without SYNC_BLOCK', () => {
      const text = `
        这是叙述部分。
        ---SYNC_BLOCK_START---
        {"gameId": "test"}
        ---SYNC_BLOCK_END---
        这是后续文本。
      `;
      const result = SyncBlockParser.extractTextContent(text);
      // 移除所有空白字符后比较内容，忽略格式差异
      const normalizedResult = result.replace(/\s+/g, ' ');
      const expected = '这是叙述部分。 这是后续文本。';
      expect(normalizedResult.trim()).toBe(expected.trim());
    });

    it('should return original text if no SYNC_BLOCK', () => {
      const text = '纯文本内容。';
      const result = SyncBlockParser.extractTextContent(text);
      expect(result).toBe(text);
    });
  });
});