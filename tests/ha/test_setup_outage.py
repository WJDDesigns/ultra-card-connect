"""Setup during an ultracard.io outage must not turn into a retry loop."""

from __future__ import annotations

from unittest.mock import AsyncMock, patch

from homeassistant.config_entries import ConfigEntryState

from custom_components.ultra_card_pro_cloud import async_setup_entry

from .conftest import ME_URL, SUB_URL, TOKEN_URL, calls_to


async def test_setup_finishes_and_backs_off_when_ultracard_is_down(hass, entry, aioclient_mock):
    aioclient_mock.post(TOKEN_URL, status=503, json={})
    aioclient_mock.get(ME_URL, status=503, json={})
    aioclient_mock.get(SUB_URL, status=503, json={})

    entry.mock_state(hass, ConfigEntryState.SETUP_IN_PROGRESS)
    with patch.object(hass.config_entries, "async_forward_entry_setups", AsyncMock(return_value=True)):
        assert await async_setup_entry(hass, entry)

    # One sign-in attempt, no second try two seconds later, and no
    # ConfigEntryNotReady (Home Assistant would retry setup every ~80 s).
    assert calls_to(aioclient_mock, TOKEN_URL, "POST") == 1
    coordinator = hass.data["ultra_card_pro_cloud"][entry.entry_id]["coordinator"]
    assert 240 <= coordinator.update_interval.total_seconds() <= 360
